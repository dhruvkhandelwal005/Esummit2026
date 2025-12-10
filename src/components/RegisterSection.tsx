import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';

export default function RegisterSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [isHovering, setIsHovering] = useState(false);

  return (
    <section 
      id="register"
      ref={sectionRef}
      className="relative py-24 lg:py-32 px-4 sm:px-6 lg:px-8"
      style={{
        background: 'linear-gradient(to bottom, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
      }}
    >
      {/* Subtle Background */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <motion.img
          src="https://images.unsplash.com/photo-1763312296905-2d6935928f57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGJhbWJvbyUyMGZvcmVzdCUyMHBlYWNlZnVsfGVufDF8fHx8MTc2NDg0MzA1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Japanese Bamboo Forest"
          className="w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.5 }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
      </div>

      {/* Traditional Japanese Wave Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 50 Q 25 30, 50 50 T 100 50' stroke='%236366f1' fill='none' stroke-width='0.5'/%3E%3Cpath d='M0 60 Q 25 40, 50 60 T 100 60' stroke='%238b5cf6' fill='none' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: '100px 100px',
        }}
      />

      {/* Animated Border Frame - Top */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px]"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: 'linear-gradient(90deg, transparent, #6366f1, transparent)',
          boxShadow: '0 0 15px rgba(99,102,241,0.5)',
        }}
      />

      {/* Animated Border Frame - Bottom */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px]"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 1.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: 'linear-gradient(90deg, transparent, #6366f1, transparent)',
          boxShadow: '0 0 15px rgba(99,102,241,0.5)',
        }}
      />

      {/* Corner Decorations */}
      {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner, i) => (
        <motion.div
          key={corner}
          className="absolute w-24 h-24 pointer-events-none"
          style={{
            [corner.split('-')[0]]: '2rem',
            [corner.split('-')[1]]: '2rem',
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
          transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <motion.path
              d={corner.includes('top') 
                ? (corner.includes('left') 
                  ? "M 0 30 L 0 0 L 30 0" 
                  : "M 70 0 L 100 0 L 100 30")
                : (corner.includes('left')
                  ? "M 0 70 L 0 100 L 30 100"
                  : "M 70 100 L 100 100 L 100 70")
              }
              fill="none"
              stroke="url(#cornerGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.6 + i * 0.1 }}
            />
            <defs>
              <linearGradient id="cornerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#dc2626" />
                <stop offset="50%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#dc2626" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
      ))}

      {/* Floating Kanji Characters */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {['登', '録', '参', '加'].map((kanji, i) => (
          <motion.div
            key={i}
            className="absolute text-red-500/10"
            style={{
              fontSize: '10rem',
              fontWeight: 900,
              left: `${20 + i * 20}%`,
              top: '50%',
            }}
            animate={{
              y: [-50, 50, -50],
              rotate: [0, 5, -5, 0],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
          >
            {kanji}
          </motion.div>
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative max-w-6xl mx-auto z-10">
        {/* Japanese Title Label */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-blue-500/30 bg-blue-500/5 backdrop-blur-sm">
            <span className="text-2xl"></span>
            <span 
              className="text-blue-300 tracking-[0.3em]"
              style={{ fontSize: '0.9rem', fontWeight: 500 }}
            >
              REGISTRATION
            </span>
            <span className="text-2xl"></span>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h2 
            className="text-white mb-4"
            style={{
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              fontWeight: 900,
              letterSpacing: '0.02em',
              lineHeight: 1.1,
              textShadow: '0 0 30px rgba(99,102,241,0.4)',
            }}
          >
            <span className="text-white">
              Join the Revolution
            </span>
          </h2>
          
          {/* Japanese Subtitle */}
          <motion.p
            className="text-white/80"
            style={{
              fontSize: 'clamp(1.2rem, 3vw, 2rem)',
              fontWeight: 300,
              letterSpacing: '0.2em',
            }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            革命に参する
          </motion.p>
        </motion.div>

        {/* Description */}
        <motion.p
          className="text-center text-white/60 max-w-2xl mx-auto mb-12"
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            lineHeight: 1.8,
            letterSpacing: '0.05em',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          Claim your seat at the epicenter of innovation. Connect with leaders, spark new possibilities, and elevate your entrepreneurial journey.
        </motion.p>

        {/* CTA Button Container */}
        <motion.div
          className="relative flex justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          {/* Register Button */}
          <motion.a
            href="https://unstop.com/college-fests/e-summit-2026-indian-institute-of-information-technology-iiit-nagpur-420099"
            target="_blank"
            rel="noopener noreferrer"
            className="relative group px-6 sm:px-10 lg:px-12 py-4 sm:py-5 lg:py-6 overflow-hidden rounded-2xl inline-block"
            onHoverStart={() => setIsHovering(true)}
            onHoverEnd={() => setIsHovering(false)}
            style={{
              background: 'linear-gradient(135deg, #e07856 0%, #d65a3c 50%, #c94b32 100%)',
              boxShadow: '0 10px 40px rgba(224, 120, 86, 0.4), 0 0 0 1px rgba(224, 120, 86, 0.2)',
            }}
          >
            {/* Shimmer Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-2xl"
              animate={{
                x: isHovering ? ['-200%', '200%'] : '-200%',
              }}
              transition={{
                duration: 1.5,
                ease: 'easeInOut',
              }}
            />

            {/* Subtle Glow on Hover */}
            <motion.div
              className="absolute inset-0 rounded-2xl"
              style={{
                background: 'radial-gradient(circle at center, rgba(255,255,255,0.2), transparent 70%)',
                filter: 'blur(20px)',
              }}
              animate={{
                opacity: isHovering ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
            />

            {/* Button Content */}
            <div className="relative z-10 flex items-center gap-2 sm:gap-3 lg:gap-4">
              {/* Japanese Text */}
              <span
                className="text-white/95 hidden sm:inline"
                style={{
                  fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
                  fontWeight: 400,
                  letterSpacing: '0.3em',
                }}
              >
                今すぐ登録
              </span>

              {/* Separator */}
              <div className="w-[2px] h-6 sm:h-8 bg-white/50 hidden sm:block" />

              {/* English Text */}
              <span
                className="text-white"
                style={{
                  fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                }}
              >
                REGISTER NOW
              </span>

              {/* Arrow Icon */}
              <motion.div
                animate={{
                  x: isHovering ? [0, 8, 0] : 0,
                }}
                transition={{
                  duration: 1,
                  repeat: isHovering ? Infinity : 0,
                  ease: 'easeInOut',
                }}
              >
                <svg 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  className="text-white"
                >
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </motion.div>
            </div>
          </motion.a>
        </motion.div>
      </div>

      {/* Speed Lines Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-[1px] bg-gradient-to-r from-transparent via-red-400 to-transparent"
            style={{
              top: `${10 + i * 12}%`,
              width: '100%',
              transformOrigin: 'center',
            }}
            animate={{
              scaleX: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              delay: i * 0.2,
              repeat: Infinity,
              repeatDelay: 1,
            }}
          />
        ))}
      </div>
    </section>
  );
}