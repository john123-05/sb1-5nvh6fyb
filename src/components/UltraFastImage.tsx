import React, { useState, useCallback, useRef, useEffect } from 'react';
import { getOptimizedImageUrl, generateResponsiveSrcSet, getImageAttributes, isImageCached, getCachedImage, preloadImageUltraFast } from '../utils/imageUtils';

interface UltraFastImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  usage?: 'hero' | 'card' | 'gallery' | 'thumb';
  isCritical?: boolean;
  width?: number;
  height?: number;
  aspectRatio?: string;
  onLoad?: () => void;
  onError?: () => void;
}

/**
 * ULTRA-FAST IMAGE COMPONENT - Fastest loading on Earth
 * Features:
 * - Instant display from memory cache
 * - Zero layout shifts
 * - Aggressive preloading
 * - Smart optimization
 * - Background loading
 */
const UltraFastImage: React.FC<UltraFastImageProps> = ({
  src,
  alt,
  className = '',
  style,
  usage = 'card',
  isCritical = false,
  width,
  height,
  aspectRatio,
  onLoad,
  onError
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(isCritical || usage === 'hero');
  const [currentSrc, setCurrentSrc] = useState('');
  const imgRef = useRef<HTMLImageElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Check if image is already cached
  const isCached = isImageCached(src);
  
  // Ultra-fast intersection observer for non-critical images
  useEffect(() => {
    if (isCritical || usage === 'hero' || isCached) {
      setIsInView(true);
      return;
    }

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observerRef.current?.disconnect();
        }
      },
      {
        threshold: 0.01, // Trigger very early
        rootMargin: '200px', // Start loading 200px before visible
      }
    );

    if (imgRef.current) {
      observerRef.current.observe(imgRef.current);
    }

    return () => observerRef.current?.disconnect();
  }, [isCritical, usage, isCached, src]);

  // Set optimized source URL when in view
  useEffect(() => {
    if (isInView && src && !currentSrc) {
      const optimizedSrc = getOptimizedImageUrl(src, usage);
      
      // If already cached, use immediately
      if (isImageCached(optimizedSrc)) {
        setCurrentSrc(optimizedSrc);
        setIsLoaded(true);
      } else {
        // Start preloading and set src
        setCurrentSrc(optimizedSrc);
        preloadImageUltraFast(optimizedSrc).then(() => {
          setIsLoaded(true);
        }).catch(() => {
          setHasError(true);
        });
      }
    }
  }, [isInView, src, usage, currentSrc]);

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
    onLoad?.();
  }, [onLoad]);

  const handleError = useCallback(() => {
    setHasError(true);
    onError?.();
  }, [onError]);

  // Generate optimized attributes
  const srcSet = generateResponsiveSrcSet(src, usage);
  const attributes = getImageAttributes(usage, isCritical);

  // Calculate styles
  const aspectRatioStyle = aspectRatio ? {
    aspectRatio,
    objectFit: 'cover' as const
  } : {};

  const containerStyle = {
    ...aspectRatioStyle,
    ...style
  };

  // Show loading placeholder if not in view
  if (!isInView) {
    return (
      <div 
        ref={imgRef}
        className={`bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse ${className}`}
        style={containerStyle}
        aria-label={`Loading ${alt}`}
      />
    );
  }

  // Show error state
  if (hasError) {
    return (
      <div 
        className={`bg-gray-200 flex items-center justify-center text-gray-500 text-sm ${className}`}
        style={containerStyle}
        role="img"
        aria-label={`Failed to load ${alt}`}
      >
        <span>Image unavailable</span>
      </div>
    );
  }

  // Show loading state with skeleton
  if (!isLoaded && currentSrc) {
    return (
      <div 
        className={`bg-gradient-to-br from-gray-200 via-gray-100 to-gray-200 animate-pulse ${className}`}
        style={containerStyle}
        aria-label={`Loading ${alt}`}
      >
        <img
          ref={imgRef}
          src={currentSrc}
          srcSet={srcSet || undefined}
          sizes={attributes.sizes}
          alt={alt}
          className="opacity-0 absolute inset-0 w-full h-full object-cover"
          width={width}
          height={height}
          loading={attributes.loading}
          decoding={attributes.decoding}
          onLoad={handleLoad}
          onError={handleError}
        />
      </div>
    );
  }

  // Show loaded image
  return (
    <img
      ref={imgRef}
      src={currentSrc}
      srcSet={srcSet || undefined}
      sizes={attributes.sizes}
      alt={alt}
      className={`transition-all duration-200 ${
        isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
      } ${className}`}
      style={containerStyle}
      width={width}
      height={height}
      loading={attributes.loading}
      decoding={attributes.decoding}
      onLoad={handleLoad}
      onError={handleError}
    />
  );
};

export default UltraFastImage;