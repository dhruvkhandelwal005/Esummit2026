/**
 * Responsive utilities
 */

export function getGridColumns() {
  if (typeof window === 'undefined') return 4;
  
  const width = window.innerWidth;
  
  if (width < 640) return 1; // Mobile
  if (width < 1024) return 2; // Tablet
  if (width < 1440) return 3; // Desktop
  return 4; // Large desktop
}

export function isMobile() {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768;
}

export function canHover() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(hover: hover)').matches && !('ontouchstart' in window);
}

