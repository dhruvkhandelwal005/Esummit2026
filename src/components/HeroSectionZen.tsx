import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Zen-style Alternating Title
export function ZenTitle() {
  const [isEnglish, setIsEnglish] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsEnglish(prev => !prev);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      className="flex flex-col items-center justify-center gap-2 sm:gap-3"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 2, delay: 1.5 }}
    >
      {/* Japanese Characters */}
      <motion.div
        className="text-white/90"
        style={{
          fontSize: 'clamp(1.8rem, 5vw, 3.5rem)',
          fontWeight: 300,
          letterSpacing: '0.4em',
          textShadow: '0 2px 20px rgba(0,0,0,0.2)',
        }}
        animate={{
          opacity: [0.85, 1, 0.85],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        峠谷
      </motion.div>

      {/* Alternating E-SUMMIT / Eサミット */}
      <div className="relative h-[2.5rem] sm:h-[3.5rem] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {isEnglish ? (
            <motion.h1
              key="english"
              className="text-white/85 absolute whitespace-nowrap"
              style={{
                fontSize: 'clamp(1.2rem, 3vw, 2.2rem)',
                fontWeight: 300,
                letterSpacing: '0.35em',
                lineHeight: 1,
                textShadow: '0 1px 15px rgba(0,0,0,0.15)',
              }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              E-SUMMIT 2026-27
            </motion.h1>
          ) : (
            <motion.h1
              key="japanese"
              className="text-white/85 absolute whitespace-nowrap"
              style={{
                fontSize: 'clamp(1.2rem, 3vw, 2.2rem)',
                fontWeight: 300,
                letterSpacing: '0.5em',
                lineHeight: 1,
                textShadow: '0 1px 15px rgba(0,0,0,0.15)',
              }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              Eサミット
            </motion.h1>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// Realistic Torii Gate in Water
export function ZenToriiGate() {
  return (
    <motion.div
      className="relative w-full max-w-4xl mx-auto"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 2.5, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <svg viewBox="0 0 700 450" className="w-full h-auto" style={{ filter: 'drop-shadow(0 12px 40px rgba(0,0,0,0.4))' }}>
        <defs>
          {/* Realistic wood gradients for torii gate */}
          <linearGradient id="woodGrain" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2a1810" />
            <stop offset="30%" stopColor="#3d2418" />
            <stop offset="50%" stopColor="#2a1810" />
            <stop offset="70%" stopColor="#3d2418" />
            <stop offset="100%" stopColor="#2a1810" />
          </linearGradient>
          
          <linearGradient id="pillarGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1a0f08" />
            <stop offset="20%" stopColor="#2a1810" />
            <stop offset="45%" stopColor="#3d2418" />
            <stop offset="55%" stopColor="#3d2418" />
            <stop offset="80%" stopColor="#2a1810" />
            <stop offset="100%" stopColor="#1a0f08" />
          </linearGradient>

          <linearGradient id="waterReflectionGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(40,25,18,0.5)" />
            <stop offset="30%" stopColor="rgba(30,18,12,0.35)" />
            <stop offset="60%" stopColor="rgba(25,15,10,0.25)" />
            <stop offset="100%" stopColor="rgba(20,12,8,0.1)" />
          </linearGradient>

          {/* Realistic water ripple patterns */}
          <radialGradient id="rippleGrad">
            <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.08)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Water horizon line - subtle */}
        <motion.line 
          x1="0" 
          y1="280" 
          x2="700" 
          y2="280" 
          stroke="rgba(255,245,235,0.12)" 
          strokeWidth="0.8"
          animate={{ opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Realistic water reflection with distortion */}
        <g>
          {/* Distorted reflection - wavy effect */}
          <motion.g 
            transform="translate(0, 560) scale(1, -1)"
            style={{ opacity: 0.55 }}
          >
            {/* Left pillar reflection with wave distortion */}
            <motion.path
              d="M 190 130 L 218 130 L 218 280 L 190 280 Z"
              fill="url(#waterReflectionGrad)"
              animate={{
                d: [
                  "M 190 130 L 218 130 L 218 280 L 190 280 Z",
                  "M 188 130 L 216 130 L 220 280 L 192 280 Z",
                  "M 192 130 L 220 130 L 216 280 L 188 280 Z",
                  "M 190 130 L 218 130 L 218 280 L 190 280 Z"
                ]
              }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Right pillar reflection with wave distortion */}
            <motion.path
              d="M 482 130 L 510 130 L 510 280 L 482 280 Z"
              fill="url(#waterReflectionGrad)"
              animate={{
                d: [
                  "M 482 130 L 510 130 L 510 280 L 482 280 Z",
                  "M 484 130 L 512 130 L 508 280 L 480 280 Z",
                  "M 480 130 L 508 130 L 512 280 L 484 280 Z",
                  "M 482 130 L 510 130 L 510 280 L 482 280 Z"
                ]
              }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            />
            
            {/* Top beam reflection - distorted */}
            <motion.path 
              d="M 120 115 Q 125 90, 130 80 L 570 80 Q 575 90, 580 115 L 562 124 L 138 124 Z" 
              fill="url(#waterReflectionGrad)"
              animate={{
                d: [
                  "M 120 115 Q 125 90, 130 80 L 570 80 Q 575 90, 580 115 L 562 124 L 138 124 Z",
                  "M 118 115 Q 123 90, 128 80 L 572 80 Q 577 90, 582 115 L 564 124 L 136 124 Z",
                  "M 122 115 Q 127 90, 132 80 L 568 80 Q 573 90, 578 115 L 560 124 L 140 124 Z",
                  "M 120 115 Q 125 90, 130 80 L 570 80 Q 575 90, 580 115 L 562 124 L 138 124 Z"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            />
            
            {/* Lower beam reflection */}
            <motion.rect 
              x="155" 
              y="185" 
              width="390" 
              height="20" 
              rx="2" 
              fill="url(#waterReflectionGrad)"
              animate={{
                x: [155, 153, 157, 155],
              }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.g>

          {/* Concentric water ripples around pillars - realistic */}
          {[
            { cx: 204, cy: 280, delay: 0 },
            { cx: 496, cy: 280, delay: 0.8 }
          ].map((ripple, i) => (
            <motion.g key={i}>
              {/* Multiple ripple rings */}
              {[0, 1, 2, 3].map((ring) => (
                <motion.ellipse
                  key={ring}
                  cx={ripple.cx}
                  cy={ripple.cy}
                  rx="20"
                  ry="6"
                  fill="none"
                  stroke="rgba(255,245,235,0.2)"
                  strokeWidth="0.8"
                  initial={{ rx: 15, ry: 4, opacity: 0.25 }}
                  animate={{ 
                    rx: [15 + ring * 10, 60 + ring * 15],
                    ry: [4 + ring * 2, 18 + ring * 4],
                    opacity: [0.25, 0]
                  }}
                  transition={{ 
                    duration: 4.5, 
                    repeat: Infinity, 
                    ease: "easeOut",
                    delay: ripple.delay + ring * 0.6
                  }}
                />
              ))}
              
              {/* Bright center splash */}
              <motion.ellipse
                cx={ripple.cx}
                cy={ripple.cy}
                rx="25"
                ry="7"
                fill="url(#rippleGrad)"
                animate={{ 
                  rx: [22, 35, 22],
                  ry: [6, 10, 6],
                  opacity: [0.15, 0.3, 0.15]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: ripple.delay }}
              />
            </motion.g>
          ))}
        </g>

        {/* Main Torii Gate - Realistic 3D appearance */}
        
        {/* Left Pillar - with depth and shadows */}
        <rect x="190" y="130" width="28" height="150" fill="url(#pillarGradient)" rx="1.5" />
        {/* Pillar highlight (light side) */}
        <rect x="191" y="130" width="6" height="150" fill="rgba(120,90,70,0.25)" opacity="0.6" />
        {/* Pillar shadow (dark side) */}
        <rect x="212" y="130" width="5" height="150" fill="rgba(10,5,3,0.5)" opacity="0.7" />
        {/* Wood grain texture lines */}
        <line x1="194" y1="135" x2="194" y2="275" stroke="rgba(60,40,25,0.3)" strokeWidth="0.5" />
        <line x1="198" y1="135" x2="198" y2="275" stroke="rgba(60,40,25,0.2)" strokeWidth="0.5" />
        <line x1="202" y1="135" x2="202" y2="275" stroke="rgba(80,60,45,0.25)" strokeWidth="0.5" />
        
        {/* Right Pillar - with depth and shadows */}
        <rect x="482" y="130" width="28" height="150" fill="url(#pillarGradient)" rx="1.5" />
        {/* Pillar highlight */}
        <rect x="483" y="130" width="6" height="150" fill="rgba(120,90,70,0.25)" opacity="0.6" />
        {/* Pillar shadow */}
        <rect x="504" y="130" width="5" height="150" fill="rgba(10,5,3,0.5)" opacity="0.7" />
        {/* Wood grain texture lines */}
        <line x1="486" y1="135" x2="486" y2="275" stroke="rgba(60,40,25,0.3)" strokeWidth="0.5" />
        <line x1="490" y1="135" x2="490" y2="275" stroke="rgba(60,40,25,0.2)" strokeWidth="0.5" />
        <line x1="494" y1="135" x2="494" y2="275" stroke="rgba(80,60,45,0.25)" strokeWidth="0.5" />

        {/* Top Crossbeam (kasagi) - curved with 3D depth */}
        <motion.g
          animate={{ y: [-0.5, 0.5, -0.5] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Main beam body */}
          <path
            d="M 120 115 Q 125 90, 130 80 L 570 80 Q 575 90, 580 115 L 562 124 Q 560 112, 557 108 L 143 108 Q 140 112, 138 124 Z"
            fill="url(#woodGrain)"
          />
          {/* Top highlight */}
          <path
            d="M 130 80 L 570 80 Q 575 90, 580 115 L 560 110 L 140 110 Q 125 95, 130 80 Z"
            fill="rgba(120,90,70,0.2)"
            opacity="0.5"
          />
          {/* Bottom shadow */}
          <path
            d="M 138 124 L 562 124 L 557 118 L 143 118 Z"
            fill="rgba(10,5,3,0.4)"
          />
          {/* Edge detail */}
          <path
            d="M 130 80 L 570 80 Q 575 90, 580 115"
            stroke="rgba(100,75,55,0.4)"
            strokeWidth="1.5"
            fill="none"
          />
        </motion.g>

        {/* Lower Crossbeam (nuki) - with 3D depth */}
        <g>
          {/* Main beam */}
          <rect x="155" y="185" width="390" height="20" rx="2" fill="url(#woodGrain)" />
          {/* Top highlight */}
          <rect x="155" y="185" width="390" height="5" rx="1" fill="rgba(120,90,70,0.2)" opacity="0.6" />
          {/* Bottom shadow */}
          <rect x="155" y="200" width="390" height="4" rx="1" fill="rgba(10,5,3,0.35)" />
          {/* Texture lines */}
          <line x1="160" y1="187" x2="540" y2="187" stroke="rgba(80,60,45,0.25)" strokeWidth="0.5" />
          <line x1="160" y1="195" x2="540" y2="195" stroke="rgba(60,40,25,0.2)" strokeWidth="0.5" />
        </g>

        {/* Support wedges - 3D */}
        <g>
          <path d="M 184 185 L 193 171 L 202 185 Z" fill="url(#woodGrain)" />
          <path d="M 184 185 L 193 171 L 189 178 Z" fill="rgba(120,90,70,0.2)" />
          <path d="M 193 171 L 202 185 L 198 178 Z" fill="rgba(10,5,3,0.4)" />
        </g>
        <g>
          <path d="M 498 185 L 507 171 L 516 185 Z" fill="url(#woodGrain)" />
          <path d="M 498 185 L 507 171 L 503 178 Z" fill="rgba(120,90,70,0.2)" />
          <path d="M 507 171 L 516 185 L 512 178 Z" fill="rgba(10,5,3,0.4)" />
        </g>

        {/* Water interaction at pillar bases - realistic foam/splash */}
        <motion.g>
          {/* Left pillar water disturbance */}
          <motion.ellipse
            cx="204"
            cy="280"
            rx="30"
            ry="8"
            fill="rgba(255,255,255,0.08)"
            filter="blur(2px)"
            animate={{ 
              rx: [28, 38, 28],
              opacity: [0.08, 0.15, 0.08]
            }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.ellipse
            cx="204"
            cy="280"
            rx="20"
            ry="5"
            fill="rgba(255,255,255,0.12)"
            animate={{ 
              rx: [18, 26, 18],
              opacity: [0.12, 0.2, 0.12]
            }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />
          
          {/* Right pillar water disturbance */}
          <motion.ellipse
            cx="496"
            cy="280"
            rx="30"
            ry="8"
            fill="rgba(255,255,255,0.08)"
            filter="blur(2px)"
            animate={{ 
              rx: [28, 38, 28],
              opacity: [0.08, 0.15, 0.08]
            }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
          />
          <motion.ellipse
            cx="496"
            cy="280"
            rx="20"
            ry="5"
            fill="rgba(255,255,255,0.12)"
            animate={{ 
              rx: [18, 26, 18],
              opacity: [0.12, 0.2, 0.12]
            }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
          />
        </motion.g>
      </svg>
    </motion.div>
  );
}

// Realistic Sakura Branch - Top corner framing
export function ZenSakuraBranch({ side }: { side: 'left' | 'right' }) {
  return (
    <motion.svg
      viewBox="0 0 400 300"
      className="absolute top-0 w-auto"
      style={{
        [side]: 0,
        height: '40vh',
        maxHeight: '400px',
        zIndex: 20,
        opacity: 0.85,
      }}
      initial={{ opacity: 0, scale: 0.9, [side === 'left' ? 'x' : 'x']: side === 'left' ? -50 : 50 }}
      animate={{ opacity: 0.85, scale: 1, x: 0 }}
      transition={{ duration: 2.5, delay: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <defs>
        {/* Realistic petal gradients */}
        <radialGradient id={`petalMain${side}`}>
          <stop offset="0%" stopColor="#ffc5d4" stopOpacity="0.98" />
          <stop offset="40%" stopColor="#ffb3c6" stopOpacity="0.95" />
          <stop offset="80%" stopColor="#ffa0b8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ff8da8" stopOpacity="0.85" />
        </radialGradient>

        <radialGradient id={`petalHighlight${side}`}>
          <stop offset="0%" stopColor="#ffe0e8" stopOpacity="0.6" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>

        {/* Branch wood texture */}
        <linearGradient id={`branchWood${side}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3a2820" />
          <stop offset="30%" stopColor="#4a3428" />
          <stop offset="50%" stopColor="#3a2820" />
          <stop offset="70%" stopColor="#4a3428" />
          <stop offset="100%" stopColor="#3a2820" />
        </linearGradient>

        <filter id="realisticGlow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Main branch with realistic texture */}
      <motion.path
        d={side === 'left' 
          ? "M 400 0 Q 320 50, 280 100 Q 240 150, 200 200 Q 160 250, 120 300"
          : "M 0 0 Q 80 50, 120 100 Q 160 150, 200 200 Q 240 250, 280 300"
        }
        stroke="url(#branchWood${side})"
        strokeWidth="12"
        fill="none"
        strokeLinecap="round"
        animate={{
          d: side === 'left'
            ? [
                "M 400 0 Q 320 50, 280 100 Q 240 150, 200 200 Q 160 250, 120 300",
                "M 400 0 Q 325 52, 285 102 Q 245 152, 205 202 Q 165 252, 125 302",
                "M 400 0 Q 320 50, 280 100 Q 240 150, 200 200 Q 160 250, 120 300"
              ]
            : [
                "M 0 0 Q 80 50, 120 100 Q 160 150, 200 200 Q 240 250, 280 300",
                "M 0 0 Q 75 52, 115 102 Q 155 152, 195 202 Q 235 252, 275 302",
                "M 0 0 Q 80 50, 120 100 Q 160 150, 200 200 Q 240 250, 280 300"
              ]
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Branch shadow/depth */}
      <motion.path
        d={side === 'left' 
          ? "M 400 0 Q 320 50, 280 100 Q 240 150, 200 200 Q 160 250, 120 300"
          : "M 0 0 Q 80 50, 120 100 Q 160 150, 200 200 Q 240 250, 280 300"
        }
        stroke="rgba(20,12,8,0.4)"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
        opacity="0.7"
        transform={side === 'left' ? "translate(3, 3)" : "translate(-3, 3)"}
        animate={{
          d: side === 'left'
            ? [
                "M 400 0 Q 320 50, 280 100 Q 240 150, 200 200 Q 160 250, 120 300",
                "M 400 0 Q 325 52, 285 102 Q 245 152, 205 202 Q 165 252, 125 302",
                "M 400 0 Q 320 50, 280 100 Q 240 150, 200 200 Q 160 250, 120 300"
              ]
            : [
                "M 0 0 Q 80 50, 120 100 Q 160 150, 200 200 Q 240 250, 280 300",
                "M 0 0 Q 75 52, 115 102 Q 155 152, 195 202 Q 235 252, 275 302",
                "M 0 0 Q 80 50, 120 100 Q 160 150, 200 200 Q 240 250, 280 300"
              ]
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Branch highlight */}
      <motion.path
        d={side === 'left' 
          ? "M 400 0 Q 320 50, 280 100 Q 240 150, 200 200 Q 160 250, 120 300"
          : "M 0 0 Q 80 50, 120 100 Q 160 150, 200 200 Q 240 250, 280 300"
        }
        stroke="rgba(120,90,70,0.35)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        opacity="0.6"
        transform={side === 'left' ? "translate(-2, -1)" : "translate(2, -1)"}
        animate={{
          d: side === 'left'
            ? [
                "M 400 0 Q 320 50, 280 100 Q 240 150, 200 200 Q 160 250, 120 300",
                "M 400 0 Q 325 52, 285 102 Q 245 152, 205 202 Q 165 252, 125 302",
                "M 400 0 Q 320 50, 280 100 Q 240 150, 200 200 Q 160 250, 120 300"
              ]
            : [
                "M 0 0 Q 80 50, 120 100 Q 160 150, 200 200 Q 240 250, 280 300",
                "M 0 0 Q 75 52, 115 102 Q 155 152, 195 202 Q 235 252, 275 302",
                "M 0 0 Q 80 50, 120 100 Q 160 150, 200 200 Q 240 250, 280 300"
              ]
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Realistic sakura blossoms along the branch */}
      {[
        { x: side === 'left' ? 340 : 60, y: 30, scale: 1 },
        { x: side === 'left' ? 300 : 100, y: 75, scale: 1.1 },
        { x: side === 'left' ? 260 : 140, y: 125, scale: 0.95 },
        { x: side === 'left' ? 220 : 180, y: 175, scale: 1.05 },
        { x: side === 'left' ? 180 : 220, y: 225, scale: 1 },
        { x: side === 'left' ? 140 : 260, y: 275, scale: 0.9 },
      ].map((pos, i) => (
        <motion.g 
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: pos.scale }}
          transition={{ duration: 1.2, delay: 1.5 + i * 0.12, ease: "backOut" }}
        >
          {/* 5-petal sakura blossom - realistic */}
          {[0, 72, 144, 216, 288].map((angle, k) => {
            const petalDist = 9;
            const px = pos.x + Math.cos((angle * Math.PI) / 180) * petalDist;
            const py = pos.y + Math.sin((angle * Math.PI) / 180) * petalDist;
            
            return (
              <motion.g key={k}>
                {/* Petal shadow */}
                <ellipse
                  cx={px + 1}
                  cy={py + 1.5}
                  rx="6.5"
                  ry="4.5"
                  fill="rgba(0,0,0,0.15)"
                  transform={`rotate(${angle} ${px} ${py})`}
                  filter="blur(1px)"
                />
                
                {/* Main petal */}
                <motion.ellipse
                  cx={px}
                  cy={py}
                  rx="6"
                  ry="4"
                  fill={`url(#petalMain${side})`}
                  stroke="#ffabc0"
                  strokeWidth="0.5"
                  transform={`rotate(${angle} ${px} ${py})`}
                  filter="url(#realisticGlow)"
                  animate={{
                    opacity: [0.95, 0.8, 0.95],
                  }}
                  transition={{
                    duration: 3.5 + i * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: k * 0.12
                  }}
                />

                {/* Petal highlight */}
                <ellipse
                  cx={px - 1}
                  cy={py - 0.8}
                  rx="2.5"
                  ry="1.8"
                  fill={`url(#petalHighlight${side})`}
                  transform={`rotate(${angle} ${px} ${py})`}
                  opacity="0.7"
                />

                {/* Petal vein detail */}
                <line
                  x1={pos.x}
                  y1={pos.y}
                  x2={px}
                  y2={py}
                  stroke="rgba(255,180,200,0.4)"
                  strokeWidth="0.6"
                  opacity="0.5"
                />
              </motion.g>
            );
          })}
          
          {/* Blossom center - stamens */}
          <circle cx={pos.x} cy={pos.y} r="2.5" fill="#ffe4a8" opacity="0.95" />
          <circle cx={pos.x} cy={pos.y} r="1.8" fill="#ffd890" opacity="0.9" />
          
          {/* Tiny stamen dots */}
          {[0, 60, 120, 180, 240, 300].map((stamenAngle, s) => {
            const sx = pos.x + Math.cos((stamenAngle * Math.PI) / 180) * 1.2;
            const sy = pos.y + Math.sin((stamenAngle * Math.PI) / 180) * 1.2;
            return (
              <motion.circle
                key={s}
                cx={sx}
                cy={sy}
                r="0.4"
                fill="#ffb366"
                animate={{
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: s * 0.1,
                }}
              />
            );
          })}

          {/* Soft glow around blossom */}
          <motion.circle
            cx={pos.x}
            cy={pos.y}
            r="12"
            fill="rgba(255,200,220,0.15)"
            filter="blur(4px)"
            animate={{
              opacity: [0.15, 0.3, 0.15],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
            style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
          />
        </motion.g>
      ))}
    </motion.svg>
  );
}
