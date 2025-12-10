/**
 * Scroll utilities for parallax and smooth scrolling
 */

export function useParallax() {
  if (typeof window === 'undefined') return { y: 0 };
  
  const isMobile = window.innerWidth < 800;
  const parallaxStrength = isMobile ? 0.3 : 1;
  
  return { parallaxStrength };
}

export function getScrollProgress() {
  if (typeof window === 'undefined') return 0;
  
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  
  return docHeight > 0 ? scrollTop / docHeight : 0;
}

