import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import '../styles/teams.css';

export function TextureBackground({ texture, className = '' }) {
  const { scrollY } = useScroll();
  const [isMobile, setIsMobile] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Subtle parallax - reduced on mobile, only when in view
  const y = useTransform(
    scrollY,
    (latest) => {
      if (!isInView || isMobile) return 0;
      return latest * 0.12;
    }
  );

  // Slow opacity breathing effect (2-4% change)
  const breathingOpacity = useTransform(
    scrollY,
    (latest) => {
      if (!isInView) return 0;
      const base = 0.98;
      const variation = Math.sin(latest * 0.001) * 0.02;
      return base + variation;
    }
  );

  return (
    <motion.div
      ref={ref}
      className={`texture-background ${className}`}
      style={{
        backgroundImage: `url(${texture})`,
        y: y,
        opacity: breathingOpacity
      }}
      initial={{ opacity: 0, filter: 'blur(4px)' }}
      animate={isInView ? { filter: 'blur(0px)' } : { filter: 'blur(4px)' }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
    />
  );
}
