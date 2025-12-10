import { motion } from 'motion/react';

interface CircularJapaneseLogoProps {
  size?: number;
  className?: string;
}

export default function CircularJapaneseLogo({ size = 32, className = '' }: CircularJapaneseLogoProps) {
  return (
    <div 
      className={`relative ${className}`} 
      style={{ width: size, height: size }}
    >
      {/* Circular Background */}
      <div 
        className="absolute inset-0 rounded-full"
        style={{
          background: 'linear-gradient(135deg, #dc2626 0%, #f97316 100%)',
          boxShadow: '0 0 20px rgba(220,38,38,0.8), inset 0 0 10px rgba(255,255,255,0.3)',
        }}
      />

      {/* Japanese Character */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span 
          className="text-white"
          style={{ 
            fontSize: `${size * 0.5}px`,
            fontWeight: 700,
            textShadow: '0 2px 4px rgba(0,0,0,0.5)',
            lineHeight: 1,
          }}
        >
          峠
        </span>
      </div>
    </div>
  );
}
