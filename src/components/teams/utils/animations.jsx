/**
 * Framer Motion animation variants
 * Centralized animation definitions
 */

export const sectionReveal = {
  hidden: { 
    opacity: 0, 
    y: -40,
    scale: 0.98,
    filter: 'blur(4px)'
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 1,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};

export const cardReveal = {
  hidden: { 
    opacity: 0, 
    y: -30,
    scale: 0.96
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};

export const memberStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

export const memberItem = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.95,
    filter: 'blur(8px)'
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.75,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};

export const titleReveal = {
  hidden: { 
    opacity: 0, 
    y: 25
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};

export const kanjiReveal = {
  hidden: { 
    opacity: 0, 
    scale: 0.85,
    y: 15
  },
  visible: {
    opacity: 0.15,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};


