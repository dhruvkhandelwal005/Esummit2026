import { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function AnimatedCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const trailX = useMotionValue(-100);
  const trailY = useMotionValue(-100);

  // Ultra-responsive spring config for instant tracking
  const mainSpringConfig = { 
    damping: 30, 
    stiffness: 400,
    mass: 0.5 
  };
  
  // Smoother trail with slight delay
  const trailSpringConfig = { 
    damping: 20, 
    stiffness: 150,
    mass: 0.8 
  };

  const cursorXSpring = useSpring(cursorX, mainSpringConfig);
  const cursorYSpring = useSpring(cursorY, mainSpringConfig);
  const trailXSpring = useSpring(trailX, trailSpringConfig);
  const trailYSpring = useSpring(trailY, trailSpringConfig);

  const rafId = useRef<number>();

  useEffect(() => {
    let mouseX = -100;
    let mouseY = -100;
    let frame = 0;

    // High-performance cursor tracking with RAF and throttling
    const updateCursor = () => {
      frame++;
      cursorX.set(mouseX);
      cursorY.set(mouseY);
      
      // Update trail less frequently for performance
      if (frame % 2 === 0) {
        trailX.set(mouseX);
        trailY.set(mouseY);
      }
      
      rafId.current = requestAnimationFrame(updateCursor);
    };

    const moveCursor = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    // Start the animation loop
    rafId.current = requestAnimationFrame(updateCursor);

    // Use passive listeners for better performance
    window.addEventListener('mousemove', moveCursor, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    
    // Add hover detection for interactive elements
    const interactiveElements = document.querySelectorAll('button, a, [role="button"], input, textarea, select');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, [cursorX, cursorY, trailX, trailY]);

  return (
    <>
      {/* Main cursor ring - instant tracking */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[1000] mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
          width: '32px',
          height: '32px',
        }}
        animate={{
          scale: isClicking ? 0.8 : (isHovering ? 1.8 : 1),
          borderWidth: isHovering ? '3px' : '2px',
          rotate: isHovering ? 90 : 0,
        }}
        transition={{
          scale: { duration: 0.15, ease: 'easeOut' },
          borderWidth: { duration: 0.15 },
          rotate: { duration: 0.3, ease: 'easeOut' },
        }}
      >
        {/* Outer ring */}
        <div 
          className="w-full h-full rounded-full border-2 border-red-500"
          style={{
            boxShadow: '0 0 20px rgba(220,38,38,0.5), inset 0 0 20px rgba(220,38,38,0.2)',
          }}
        />
        
        {/* Crosshair when hovering */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{
            opacity: isHovering ? 1 : 0,
            scale: isHovering ? 1 : 0.5,
          }}
          transition={{ duration: 0.2 }}
        >
          <div className="w-full h-[2px] bg-red-500 absolute" />
          <div className="h-full w-[2px] bg-red-500 absolute" />
        </motion.div>
      </motion.div>
      
      {/* Inner dot - perfect tracking */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-red-500 pointer-events-none z-[1001]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: '0 0 10px rgba(220,38,38,0.8)',
        }}
        animate={{
          scale: isClicking ? 0 : 1,
        }}
        transition={{ duration: 0.1 }}
      />

      {/* Smooth trail effect */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-[999]"
        style={{
          x: trailXSpring,
          y: trailYSpring,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(220,38,38,0.6) 0%, rgba(220,38,38,0.3) 50%, transparent 100%)',
          filter: 'blur(2px)',
        }}
      />

      {/* Ambient spotlight - smooth follow */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[998] hidden lg:block"
        style={{
          x: trailXSpring,
          y: trailYSpring,
          translateX: '-50%',
          translateY: '-50%',
          width: '400px',
          height: '400px',
        }}
      >
        <motion.div
          className="w-full h-full rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(220,38,38,0.08) 0%, rgba(220,38,38,0.04) 40%, transparent 70%)',
            filter: 'blur(40px)',
          }}
          animate={{
            scale: isHovering ? 1.2 : 1,
            opacity: isHovering ? 1 : 0.7,
          }}
          transition={{ duration: 0.4 }}
        />
      </motion.div>

      {/* Click ripple effect */}
      {isClicking && (
        <motion.div
          className="fixed top-0 left-0 rounded-full border-2 border-red-400 pointer-events-none z-[997]"
          style={{
            x: cursorXSpring,
            y: cursorYSpring,
            translateX: '-50%',
            translateY: '-50%',
          }}
          initial={{ width: 20, height: 20, opacity: 1 }}
          animate={{ 
            width: 80, 
            height: 80, 
            opacity: 0,
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      )}
    </>
  );
}