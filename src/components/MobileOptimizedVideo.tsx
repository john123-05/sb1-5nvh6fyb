import React, { useState, useEffect } from 'react';

interface MobileOptimizedVideoProps {
  videoSrc: string;
  posterSrc: string;
  alt: string;
  className?: string;
  mobileBreakpoint?: number;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsInline?: boolean;
}

const MobileOptimizedVideo: React.FC<MobileOptimizedVideoProps> = ({
  videoSrc,
  posterSrc,
  alt,
  className = '',
  mobileBreakpoint = 768,
  autoPlay = false,
  muted = true,
  loop = false,
  playsInline = true
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < mobileBreakpoint);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [mobileBreakpoint]);

  // On mobile, show static image instead of video
  if (isMobile) {
    return (
      <img
        src={posterSrc}
        alt={alt}
        className={`w-full h-full object-cover ${className}`}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
      />
    );
  }

  // On desktop, show optimized video
  return (
    <video
      className={`w-full h-full object-cover ${className}`}
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      poster={posterSrc}
      onLoadStart={() => setIsLoaded(true)}
      preload="metadata"
    >
      <source src={videoSrc} type="video/mp4" />
      <img src={posterSrc} alt={alt} className="w-full h-full object-cover" />
    </video>
  );
};

export default MobileOptimizedVideo;