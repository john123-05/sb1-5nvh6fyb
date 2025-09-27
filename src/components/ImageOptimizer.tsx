import React, { useState, useEffect } from 'react';

interface ImageOptimizerProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  sizes?: string;
  loading?: 'lazy' | 'eager';
}

const ImageOptimizer: React.FC<ImageOptimizerProps> = ({
  src,
  alt,
  className = '',
  style,
  sizes = '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw',
  loading = 'lazy'
}) => {
  const [imageSrc, setImageSrc] = useState(src);
  const [isWebPSupported, setIsWebPSupported] = useState(false);

  useEffect(() => {
    // Check WebP support
    const webP = new Image();
    webP.onload = webP.onerror = function () {
      setIsWebPSupported(webP.height === 2);
    };
    webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
  }, []);

  // If WebP is supported and we have a jpg/png, try to use WebP version
  useEffect(() => {
    if (isWebPSupported && (src.endsWith('.jpg') || src.endsWith('.jpeg') || src.endsWith('.png'))) {
      const webpSrc = src.replace(/\.(jpg|jpeg|png)$/, '.webp');
      // You would implement WebP conversion logic here in a real app
      // For now, we'll just use the original
      setImageSrc(src);
    }
  }, [isWebPSupported, src]);

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      style={style}
      sizes={sizes}
      loading={loading}
      decoding="async"
    />
  );
};

export default ImageOptimizer;