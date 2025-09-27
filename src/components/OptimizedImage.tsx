import React, { useState, useCallback, useRef, useEffect } from 'react';
import { getOptimizedImageUrl, generateResponsiveSrcSet, getImageAttributes } from '../utils/imageUtils';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  usage?: 'hero' | 'card' | 'gallery' | 'thumb';
  isCritical?: boolean;
  width?: number;
  height?: number;
  onLoad?: () => void;
  onError?: () => void;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className = '',
  style,
  usage = 'card',
  isCritical = false,
  width,
  height,
  onLoad,
  onError
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(isCritical || usage === 'hero');
  const imgRef = useRef<HTMLImageElement>(null);

  // Intersection Observer for lazy loading non-critical images
  useEffect(() => {
    if (isCritical || usage === 'hero') return; // Skip observer for critical images
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '50px', // Start loading 50px before entering viewport
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [isCritical, usage]);

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
    onLoad?.();
  }, [onLoad]);

  const handleError = useCallback(() => {
    setHasError(true);
    onError?.();
    console.warn(`Failed to load image: ${src}`);
  }, [src, onError]);

  // Generate optimized URLs and attributes
  const optimizedSrc = getOptimizedImageUrl(src, usage);
  const srcSet = generateResponsiveSrcSet(src, usage);
  const attributes = getImageAttributes(usage, isCritical);

  // Don't render until in view (for lazy loaded images)
  if (!isInView) {
    return (
      <div 
        ref={imgRef}
        className={`bg-gray-200 animate-pulse ${className}`}
        style={{ width, height, ...style }}
      />
    );
  }

  // Error state
  if (hasError) {
    return (
      <div 
        className={`bg-gray-200 flex items-center justify-center text-gray-500 text-sm ${className}`}
        style={{ width, height, ...style }}
      >
        Image unavailable
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={optimizedSrc}
      srcSet={srcSet || undefined}
      sizes={attributes.sizes}
      alt={alt}
      className={`transition-opacity duration-300 ${
        isLoaded ? 'opacity-100' : 'opacity-70'
      } ${className}`}
      style={style}
      width={width}
      height={height}
      loading={attributes.loading}
      decoding={attributes.decoding}
      fetchPriority={attributes.fetchPriority}
      onLoad={handleLoad}
      onError={handleError}
    />
  );
};

export default OptimizedImage;