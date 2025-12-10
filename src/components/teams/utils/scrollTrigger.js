import { useEffect } from 'react';

// GSAP ScrollTrigger integration (optional - install with: npm install gsap)
export function useScrollTrigger() {
  useEffect(() => {
    // Try to use GSAP if available, otherwise use Framer Motion (already implemented)
    try {
      const gsap = require('gsap');
      const ScrollTrigger = require('gsap/ScrollTrigger');
      
      if (gsap && ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);

        // Smooth chapter transitions
        const sections = document.querySelectorAll('.chapter-section');
        
        sections.forEach((section) => {
          gsap.fromTo(
            section,
            {
              opacity: 0,
              y: 50
            },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
              }
            }
          );
        });

        // Staggered reveal of domain blocks
        const domainBlocks = document.querySelectorAll('.domain-block');
        
        domainBlocks.forEach((block, index) => {
          gsap.fromTo(
            block,
            {
              opacity: 0,
              y: 30,
              scale: 0.95
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              delay: index * 0.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: block,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
              }
            }
          );
        });

        return () => {
          ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
      }
    } catch (e) {
      // GSAP not installed - Framer Motion handles animations
      console.log('GSAP not available, using Framer Motion animations');
    }
  }, []);
}

