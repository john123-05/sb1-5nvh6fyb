// Image utility functions and centralized asset URLs

/**
 * All image and video assets with direct URLs from the provided JSON
 */
export const IMAGE_PATHS = {
  // Logo
  LOGO: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/logo-transparent-liftpic.png',
  
  // Hero images carousel
  HERO_BACKGROUND: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/liftpicutres-onridecam-edelwies.jpeg',
  HERO_CAROUSEL: [
    'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/titlis-liftpicutres-image.jpg',
    'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/processing-software-tags-and-uploads2.jpg',
    'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/ploseliftpicutres-camerasystem.jpg',
    'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/messeeventsfotosystem.jpg',
    'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/liftpicutrestitlisfotoanlage.jpg',
    'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/liftpicutres-rollercoaster.jpg',
    'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/liftpicturesexampleImagetobbogun-run.jpg',
    'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/liftpicturesexampleImagewaterpark.jpg',
  ],
  
  // Project images
  PROJECTS: {
    EDELWEISS: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/edelwies-beispiel-image.jpg',
    TITLIS: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/titlis-liftpicutres-image.jpg',
    PLOSE: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/plose-liftpicutres-camera-system.jpg',
  },
  
  // Case study galleries
  GALLERIES: {
    EDELWEISS: [
      'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/edelwies-beispiel-image.jpg',
      'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/liftpicutres-onridecam-edelwies.jpeg',
      'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/eulen1.jpg',
    ],
    PLOSE: [
      'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/plose-liftpicutres-camera-system.jpg',
      'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/plose-camera.jpg',
      'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/plose-liftpicutres.jpg',
      'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/plose-kasse-fotos.jpg',
    ],
    TITLIS: [
      'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/titlis-liftpicutres-image.jpg',
      'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/liftpicutresImage.jpg',
    ]
  },
  
  // Solution pages
  SOLUTIONS: {
    ONRIDECAM_HERO: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/onridecamera-system-attraction.jpg',
    PLOSE_CAMERA: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/plose-camera.jpg',
  },
  
  // Step images for How It Works
  STEPS: {
    CAMERA_CAPTURE: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/camera-captures-onride-rollercoaster-2.jpg',
    PROCESSING: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/processing-software-tags-and-uploads.jpg',
    GUEST_ACCESS: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/plose-kasse-fotos.jpg',
  },
  
  // Industry specific images
  INDUSTRIES: {
    ALPINE_COASTERS: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/edelwies-beispiel-image.jpg',
    ROLLERCOASTERS: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/liftpicutres-rollercoaster.jpg',
    WATERPARKS: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/liftpicturesexampleImagewaterpark.jpg',
    SKI_RESORTS: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/plose-liftpicutres-camera-system.jpg',
    VIEWING_POINTS: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/liftpicutrestitlisfotoanlage.jpg',
    EVENTS: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/messeeventsfotosystem.jpg',
  },
  
  // Videos
  VIDEOS: {
    ONRIDECAM_MP4: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/onridecamera-liftpicutres.mp4',
    ONRIDECAM_SETUP: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/onridecamera-liftpicutres-setup.mp4',
    PHOTOPOINT: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/photopoint-liftpicutres.mp4',
    SB_KIOSK: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/sb-terminal-liftpicutres.mp4',
    SB_KIOSK_POSTER: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/sb-terminal-liftpicutres.jpg',
  },
  
  // PhotoPoint specific images
  PHOTOPOINT: {
    ALPINE: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/edelwies-onride-camera.jpg',
    TRIGGER: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/plosephotosystem.jpg',
    LIFTPICTURES: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/liftpicutresImage.jpg',
  },
  
  // Special assets
  EULENBLITZ: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/edelwies-eulenblitz-liftpicutres.jpg',
  CAMERA_CAPTURES_ROLLERCOASTER: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/camera-captures-onride-rollercoaster-2.jpg',
  PROCESSING_SOFTWARE: 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres/processing-software-tags-and-uploads.jpg',
  
  // Fallback
  FALLBACK: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2VlZSIvPjx0ZXh0IHg9IjIwMCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIwLjNlbSI+SW1hZ2UgTm90IEF2YWlsYWJsZTwvdGV4dD48L3N2Zz4='
} as const;

/**
 * Validates if an image URL is accessible
 * @param src Image source URL
 * @returns Promise<boolean>
 */
export const validateImageUrl = async (src: string): Promise<boolean> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
    
    // Timeout after 5 seconds
    setTimeout(() => resolve(false), 5000);
  });
};

/**
 * Gets a reliable image source with fallback
 * @param primarySrc Primary image source
 * @param fallbackSrc Fallback image source
 * @returns Promise<string>
 */
export const getReliableImageSrc = async (
  primarySrc: string, 
  fallbackSrc: string = IMAGE_PATHS.FALLBACK
): Promise<string> => {
  const isValid = await validateImageUrl(primarySrc);
  return isValid ? primarySrc : fallbackSrc;
};

/**
 * Smart image size calculation based on viewport and usage
 */
export const getOptimalImageSize = (usage: 'hero' | 'card' | 'gallery' | 'thumb' = 'card'): number => {
  const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1200;
  
  switch (usage) {
    case 'hero': return Math.min(screenWidth * 2, 1920); // High DPI hero
    case 'gallery': return Math.min(screenWidth * 1.5, 1200); // Gallery images
    case 'thumb': return Math.min(screenWidth * 0.5, 400); // Thumbnails
    default: return Math.min(screenWidth, 800); // Cards/general
  }
};

/**
 * Ultra-fast image URL with smart sizing
 */
export const getOptimizedImageUrl = (url: string, usage: 'hero' | 'card' | 'gallery' | 'thumb' = 'card'): string => {
  // For Supabase URLs, add optimization parameters
  if (url.includes('pigjsdkxcpzbhcwwhmjd.supabase.co')) {
    const optimalSize = getOptimalImageSize(usage);
    const quality = usage === 'hero' ? 85 : 75; // Higher quality for hero images
    
    // Extract filename from URL
    const parts = url.split('/');
    const filename = parts[parts.length - 1];
    
    // Use transform parameters for better performance
    const baseUrl = 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres';
    return `${baseUrl}/${filename}?width=${optimalSize}&quality=${quality}`;
  }
  
  return url; // Return original for non-Supabase URLs
};

/**
 * Generate responsive srcSet with multiple sizes
 */
export const generateResponsiveSrcSet = (url: string, usage: 'hero' | 'card' | 'gallery' | 'thumb' = 'card'): string => {
  if (!url.includes('pigjsdkxcpzbhcwwhmjd.supabase.co')) {
    return ''; // No srcSet for non-Supabase URLs
  }
  
  const parts = url.split('/');
  const filename = parts[parts.length - 1];
  const baseUrl = 'https://pigjsdkxcpzbhcwwhmjd.supabase.co/storage/v1/object/public/liftpicutres';
  
  const sizes = usage === 'hero' ? [800, 1200, 1600, 1920] : [400, 600, 800, 1200];
  const quality = usage === 'hero' ? 85 : 75;
  
  return sizes
    .map(size => `${baseUrl}/${filename}?width=${size}&quality=${quality} ${size}w`)
    .join(', ');
};

// Optimized loading attributes
export const getImageAttributes = (usage: 'hero' | 'card' | 'gallery' | 'thumb' = 'card', isCritical: boolean = false) => ({
  sizes: usage === 'hero' 
    ? '100vw' 
    : usage === 'thumb'
    ? '(max-width: 768px) 50vw, 25vw'
    : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw',
  loading: (isCritical || usage === 'hero') ? 'eager' as const : 'lazy' as const,
  decoding: isCritical ? 'sync' as const : 'async' as const,
  fetchPriority: isCritical ? 'high' as const : 'low' as const,
});

/**
 * High-performance preloading for local assets (instant loading)
 * @param imageSources Array of local image sources to preload immediately
 */
export const preloadLocalAssets = (imageSources: string[]): void => {
  console.log(`⚡ PRELOADING ${imageSources.length} local assets instantly...`);
  
  imageSources.forEach(src => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    link.fetchPriority = 'high';
    link.crossOrigin = 'anonymous';
    link.onload = () => console.log(`✅ Local asset loaded: ${src}`);
    link.onerror = () => console.warn(`❌ Local asset failed: ${src}`);
    document.head.appendChild(link);
  });
  
  console.log(`✅ LOCAL ASSETS: ${imageSources.length} images preloading at maximum speed`);
};

/**
 * Background preloading for external assets after local assets are loaded
 * @param imageSources Array of external image/video sources to preload in background
 */
export const preloadExternalAssets = (imageSources: string[]): void => {
  console.log(`🌐 STARTING background loading of ${imageSources.length} external assets...`);
  
  imageSources.forEach((src, index) => {
    // Stagger loading to prevent blocking
    setTimeout(() => {
      const link = document.createElement('link');
      link.rel = 'preload';
      // Determine the asset type
      if (src.includes('.mp4') || src.includes('.mov')) {
        link.as = 'video';
      } else {
        link.as = 'image';
      }
      link.href = src;
      link.fetchPriority = 'low';
      link.crossOrigin = 'anonymous';
      link.onload = () => console.log(`✅ External asset loaded: ${src}`);
      link.onerror = () => console.warn(`❌ External asset failed: ${src}`);
      document.head.appendChild(link);
      
      // Alternative method: Create img/video element for better browser support
      if (src.includes('.mp4') || src.includes('.mov')) {
        const video = document.createElement('video');
        video.src = src;
        video.preload = 'metadata';
        video.onloadstart = () => console.log(`🎥 Video preload started: ${src}`);
        video.onerror = () => console.warn(`❌ Video preload failed: ${src}`);
      } else {
        const img = new Image();
        img.src = src;
        img.onload = () => console.log(`🖼️ Image preloaded: ${src}`);
        img.onerror = () => console.warn(`❌ Image preload failed: ${src}`);
      }
    }, index * 50); // Stagger by 50ms intervals
  });
  
  console.log(`✅ EXTERNAL ASSETS: ${imageSources.length} assets loading in background`);
};

// LOCAL ASSETS - Load instantly for immediate display
export const LOCAL_HERO_ASSETS = [
  IMAGE_PATHS.LOGO,
  ...IMAGE_PATHS.HERO_CAROUSEL, // Now all Supabase assets
] as const;

// EXTERNAL ASSETS - Load in background after local assets
export const EXTERNAL_ASSETS_TO_PRELOAD = [
  // Hero background (external)
  IMAGE_PATHS.HERO_BACKGROUND,
  
  // Project images
  IMAGE_PATHS.PROJECTS.EDELWEISS,
  IMAGE_PATHS.PROJECTS.TITLIS,
  IMAGE_PATHS.PROJECTS.PLOSE,
  
  // Project galleries (external URLs)
  ...IMAGE_PATHS.GALLERIES.EDELWEISS,
  ...IMAGE_PATHS.GALLERIES.PLOSE,
  ...IMAGE_PATHS.GALLERIES.TITLIS,
  
  // Solution pages
  IMAGE_PATHS.SOLUTIONS.ONRIDECAM_HERO,
  IMAGE_PATHS.SOLUTIONS.PLOSE_CAMERA,
  
  // Step images
  IMAGE_PATHS.STEPS.CAMERA_CAPTURE,
  IMAGE_PATHS.STEPS.PROCESSING,
  IMAGE_PATHS.STEPS.GUEST_ACCESS,
  
  // Industry images (external)
  IMAGE_PATHS.INDUSTRIES.ALPINE_COASTERS,
  IMAGE_PATHS.INDUSTRIES.ROLLERCOASTERS,
  IMAGE_PATHS.INDUSTRIES.WATERPARKS,
  IMAGE_PATHS.INDUSTRIES.SKI_RESORTS,
  IMAGE_PATHS.INDUSTRIES.VIEWING_POINTS,
  IMAGE_PATHS.INDUSTRIES.EVENTS,
  
  // Videos
  IMAGE_PATHS.VIDEOS.ONRIDECAM_MP4,
  IMAGE_PATHS.VIDEOS.ONRIDECAM_SETUP,
  IMAGE_PATHS.VIDEOS.PHOTOPOINT,
  IMAGE_PATHS.VIDEOS.SB_KIOSK,
  
  // PhotoPoint specific images
  IMAGE_PATHS.PHOTOPOINT.ALPINE,
  IMAGE_PATHS.PHOTOPOINT.TRIGGER,
  IMAGE_PATHS.PHOTOPOINT.LIFTPICTURES,
  
  // Special assets
  IMAGE_PATHS.EULENBLITZ,
  IMAGE_PATHS.CAMERA_CAPTURES_ROLLERCOASTER,
  IMAGE_PATHS.PROCESSING_SOFTWARE,
  
  // Video poster images
  IMAGE_PATHS.VIDEOS.SB_KIOSK_POSTER,
] as const;

/**
 * Two-tier loading strategy for maximum performance
 * @param onLocalComplete Callback when local assets finish loading
 */
export const initializeOptimizedLoading = (onLocalComplete?: () => void): void => {
  console.log('🚀 HERO PAGE: Starting ultra-fast loading sequence...');
  
  // Phase 1: Load local assets instantly (highest priority)
  preloadLocalAssets(LOCAL_HERO_ASSETS);
  
  // Phase 2: After a short delay, start background loading of external assets
  setTimeout(() => {
    preloadExternalAssets(EXTERNAL_ASSETS_TO_PRELOAD);
    onLocalComplete?.();
    console.log('✅ HERO PAGE: Local assets loaded, external assets loading in background');
  }, 100); // Very short delay to prioritize local assets
};