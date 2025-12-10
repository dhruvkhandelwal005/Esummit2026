import { motion } from 'motion/react';

interface JapaneseLogoProps {
  size?: 'small' | 'medium' | 'large';
  animated?: boolean;
  className?: string;
}

export default function JapaneseLogo({ size = 'medium', animated = true, className = '' }: JapaneseLogoProps) {
  const dimensions = {
    small: { width: 50, height: 50, fontSize: '1.5rem', subFontSize: '0.5rem' },
    medium: { width: 70, height: 70, fontSize: '2rem', subFontSize: '0.65rem' },
    large: { width: 100, height: 100, fontSize: '3rem', subFontSize: '0.9rem' },
  };

  const dim = dimensions[size];

  return (
    <div className={`relative ${className}`} style={{ width: dim.width, height: dim.height }}>
      {/* Main Seal Container */}
      <motion.div
        className="relative w-full h-full"
        initial={animated ? { scale: 0, rotate: -180 } : {}}
        animate={animated ? { scale: 1, rotate: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {/* Red Square Background (Japanese Hanko/Seal Style) */}
        <div 
          className="absolute inset-0 rounded-lg"
          style={{
            background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
            border: '2px solid #dc2626',
            boxShadow: '0 0 30px rgba(220,38,38,0.6), inset 0 0 20px rgba(255,255,255,0.1)',
          }}
        />

        {/* Animated Glow Effect */}
        {animated && (
          <motion.div
            className="absolute inset-0 rounded-lg"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        )}

        {/* Japanese Characters */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div 
            className="text-white text-center relative z-10"
            initial={animated ? { opacity: 0 } : {}}
            animate={animated ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {/* Main Kanji */}
            <div 
              className="tracking-wider leading-none"
              style={{ 
                fontSize: dim.fontSize,
                fontWeight: 700,
                textShadow: '0 2px 8px rgba(0,0,0,0.5)',
              }}
            >
              峠谷
            </div>
            
            {/* Subtitle */}
            <div 
              className="mt-1 tracking-widest opacity-90 leading-none"
              style={{ 
                fontSize: dim.subFontSize,
                fontWeight: 500,
              }}
            >
              E-SUMMIT
            </div>
          </motion.div>
        </div>

        {/* Traditional Border Pattern */}
        <div 
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        />
      </motion.div>

      {/* Corner Decorations (Traditional Japanese Corners) */}
      <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-yellow-400/60 rounded-tl" />
      <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-yellow-400/60 rounded-tr" />
      <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-yellow-400/60 rounded-bl" />
      <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-yellow-400/60 rounded-br" />
    </div>
  );
}
