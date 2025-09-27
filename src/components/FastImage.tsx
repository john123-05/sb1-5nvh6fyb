import React, { useState, useCallback } from 'react';
import { getOptimizedImageUrl, generateResponsiveSrcSet, getImageAttributes } from '../utils/imageUtils';

interface FastImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  usage?: 'hero' | 'card' | 'gallery' | 'thumb';
  isCritical?: boolean;
  width?: number;
  height?: number;
  aspectRatio?: string; // e.g., "16/9", "4/3", "1/1"
}

/**
 * Ultra-fast loading image component with immediate display
 * No lazy loading - loads instantly for maximum speed
 */
const FastImage: React.FC<FastImageProps> = ({
  src,
  alt,
  className = '',
  style,
  usage = 'card',
  isCritical = true,
  width,
  height,
  aspectRatio
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
  }, []);

  const handleError = useCallback(() => {
    setHasError(true);
    console.warn(`FastImage failed to load: ${src}`);
  }, [src]);

  // Generate optimized URLs and attributes for maximum speed
  const optimizedSrc = getOptimizedImageUrl(src, usage);
  const srcSet = generateResponsiveSrcSet(src, usage);
  const attributes = getImageAttributes(usage, true); // Always critical

  // Calculate aspect ratio styles
  const aspectRatioStyle = aspectRatio ? {
    aspectRatio,
    objectFit: 'cover' as const
  } : {};

  const containerStyle = {
    ...aspectRatioStyle,
    ...style
  };

  if (hasError) {
    return (
      <div 
        className={`bg-gray-200 flex items-center justify-center text-gray-500 text-sm ${className}`}
        style={containerStyle}
      >
        <span>Image unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={optimizedSrc}
      srcSet={srcSet || undefined}
      sizes={attributes.sizes}
      alt={alt}
      className={`transition-opacity duration-200 ${
        isLoaded ? 'opacity-100' : 'opacity-80'
      } ${className}`}
      style={containerStyle}
      width={width}
      height={height}
      loading="eager" // Always load immediately
      decoding="sync" // Synchronous decoding for speed
      fetchPriority="high" // High priority loading
      onLoad={handleLoad}
      onError={handleError}
    />
  );
};

export default FastImage;