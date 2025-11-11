/**
 * Lazy Loading Utility
 * Optimizes image loading for better performance
 */

/**
 * Initialize lazy loading for images with data-src attribute
 */
export function initLazyLoading() {
  // Check if Intersection Observer is supported
  if (!('IntersectionObserver' in window)) {
    // Fallback: load all images immediately
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => {
      if (img.dataset.src) {
        img.src = img.dataset.src;
        img.classList.add('loaded');
      }
    });
    return;
  }

  // Create Intersection Observer
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        
        // Load image
        if (img.dataset.src) {
          // Add loading state
          img.style.opacity = '0';
          
          // Create new image to preload
          const imageLoader = new Image();
          imageLoader.onload = () => {
            img.src = img.dataset.src;
            img.classList.add('loaded');
            img.style.opacity = '1';
            
            // Remove data-src to prevent reloading
            img.removeAttribute('data-src');
          };
          imageLoader.onerror = () => {
            console.warn('Failed to load image:', img.dataset.src);
            img.style.opacity = '1';
            img.classList.add('loaded');
          };
          imageLoader.src = img.dataset.src;
        }
        
        // Stop observing this image
        observer.unobserve(img);
      }
    });
  }, {
    rootMargin: '50px', // Start loading 50px before image enters viewport
    threshold: 0.01
  });

  // Observe all lazy images
  const lazyImages = document.querySelectorAll('img[data-src]');
  lazyImages.forEach(img => {
    imageObserver.observe(img);
  });
}

/**
 * Initialize lazy loading when DOM is ready
 */
export function setupLazyLoading() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLazyLoading);
  } else {
    initLazyLoading();
  }
  
  // Re-initialize for dynamically added images
  const observer = new MutationObserver(() => {
    initLazyLoading();
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

