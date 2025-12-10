import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import Navbar from './Navbar';
import RegisterSection from './RegisterSection';
import EventsSection from './EventsSection';
import SpeakersSection from './SpeakersSection';
import Footer from './Footer';
import JapaneseBackground from './JapaneseBackground';
const heroImage = new URL('../assets/hero.jpg', import.meta.url).href;
// Use public/ assets for workshops (served at root)
const vlsiImg = '/esummit.jpg';
const nvidiaImg = '/esummit.jpg';
const igniteImg = '/esummit.jpg';
import { useIsMobile } from '../hooks/useIsMobile';

// Optimized Sakura Petal Component
const SakuraPetal: React.FC<{ delay: number; duration: number; startX: number }> = ({ delay, duration, startX }) => {
  const randomRotation = useRef(Math.random() * 360).current;
  const randomSize = useRef(10 + Math.random() * 8).current;
  const randomSwayAmplitude = useRef(40 + Math.random() * 60).current;
  const randomSwayFrequency = useRef(2 + Math.random() * 2).current;
  const petalId = useRef(`petal-${delay}-${startX}`).current;

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: `${startX}%`,
        top: '-5%',
        width: `${randomSize}px`,
        height: `${randomSize}px`,
        zIndex: 30,
        willChange: 'transform',
      }}
      initial={{ 
        y: 0, 
        x: 0, 
        opacity: 0,
        rotate: randomRotation,
      }}
      animate={{
        y: ['0vh', '115vh'],
        x: [0, randomSwayAmplitude, -randomSwayAmplitude * 0.5, 0],
        opacity: [0, 1, 1, 0],
        rotate: [randomRotation, randomRotation + 360 * randomSwayFrequency],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      <svg viewBox="0 0 30 30" className="w-full h-full">
        <defs>
          <radialGradient id={`petalGrad-${petalId}`}>
            <stop offset="0%" stopColor="#ffd4e5" />
            <stop offset="100%" stopColor="#ff9cc2" />
          </radialGradient>
        </defs>
        <g>
          {[0, 72, 144, 216, 288].map((angle, i) => {
            const x = 15 + Math.cos((angle * Math.PI) / 180) * 8;
            const y = 15 + Math.sin((angle * Math.PI) / 180) * 8;
            return (
              <ellipse
                key={i}
                cx={x}
                cy={y}
                rx="5"
                ry="3.5"
                fill={`url(#petalGrad-${petalId})`}
                stroke="#ffabc8"
                strokeWidth="0.5"
                transform={`rotate(${angle} ${x} ${y})`}
              />
            );
          })}
          <circle cx="15" cy="15" r="2" fill="#ffe4a8" />
        </g>
      </svg>
    </motion.div>
  );
}

// Zen-style Alternating Title Component
function ZenTitle() {
  const [isEnglish, setIsEnglish] = useState(true);
  const isMobile = useIsMobile();

  useEffect(() => {
    const interval = setInterval(() => {
      setIsEnglish(prev => !prev);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      className="flex flex-col items-center justify-center gap-3 sm:gap-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: isMobile ? 0.8 : 1.5, delay: isMobile ? 0.3 : 1.2 }}
    >
      {/* Japanese Characters (always visible) */}
      <motion.div
        className="text-white tracking-wider"
        style={{
          fontSize: 'clamp(2rem, 6vw, 4.5rem)',
          fontWeight: 300,
          letterSpacing: '0.3em',
          textShadow: '0 0 40px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.9), 0 4px 30px rgba(0,0,0,0.6), 0 0 80px rgba(255,255,255,0.1)',
          filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.3))',
        }}
        animate={{
          opacity: isMobile ? 1 : [0.95, 1, 0.95],
        }}
        transition={{ duration: 4, repeat: isMobile ? 0 : Infinity, ease: "easeInOut" }}
      >
        
      </motion.div>

      {/* Alternating E-SUMMIT / Eサミット */}
      <div className="relative h-[3rem] sm:h-[4rem] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {isEnglish ? (
            <motion.h1
              key="english"
              className="text-white absolute whitespace-nowrap"
              style={{
                fontSize: 'clamp(1.5rem, 4vw, 3rem)',
                fontWeight: 200,
                letterSpacing: '0.3em',
                lineHeight: 1,
                textShadow: '0 0 30px rgba(0,0,0,0.9), 0 0 15px rgba(0,0,0,1), 0 4px 20px rgba(0,0,0,0.7), 0 0 60px rgba(255,255,255,0.15)',
                filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.25))',
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: isMobile ? 0.5 : 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
             <b> E-SUMMIT 2026-27</b>
            </motion.h1>
          ) : (
            <motion.h1
              key="japanese"
              className="text-white absolute whitespace-nowrap"
              style={{
                fontSize: 'clamp(1.5rem, 4vw, 3rem)',
                fontWeight: 300,
                letterSpacing: '0.4em',
                lineHeight: 1,
                textShadow: '0 0 30px rgba(0,0,0,0.9), 0 0 15px rgba(0,0,0,1), 0 4px 20px rgba(0,0,0,0.7), 0 0 60px rgba(255,255,255,0.15)',
                filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.25))',
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: isMobile ? 0.5 : 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              Eサミット 2026-27
            </motion.h1>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function HomePage({ onNavigateToAbout, onNavigateToSponsors, onNavigateToTeam, onNavigateToContact }: { onNavigateToAbout?: () => void; onNavigateToSponsors?: () => void; onNavigateToTeam?: () => void; onNavigateToContact?: () => void }) {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const petalCount = prefersReducedMotion ? 0 : (isMobile ? 8 : 25);

  return (
    <div className="w-full min-h-screen overflow-x-hidden relative">
      <Navbar onNavigateToAbout={onNavigateToAbout} onNavigateToSponsors={onNavigateToSponsors} onNavigateToTeam={onNavigateToTeam} onNavigateToContact={onNavigateToContact} />

      {/* Japanese Pattern Background */}
      <JapaneseBackground />

      {/* Falling Sakura Petals */}
      {!prefersReducedMotion && petalCount > 0 && (
        <div className="fixed inset-0 pointer-events-none z-40">
          {Array.from({ length: petalCount }).map((_, i) => (
            <SakuraPetal
              key={i}
              delay={i * (isMobile ? 1.5 : 0.8)}
              duration={isMobile ? 20 : (18 + Math.random() * 8)}
              startX={Math.random() * 100}
            />
          ))}
        </div>
      )}

      {/* Zen Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" id="home">
        {/* Brighter Japanese Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0">
            <motion.img 
              src={heroImage}
              alt="Landing background" 
              className="w-full h-full object-cover opacity-60"
              loading="eager"
              decoding="async"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 0.6, scale: 1 }}
              transition={{ duration: 2, ease: [0.23, 1, 0.32, 1] }}
              style={{
                objectPosition: 'center center',
              }}
            />
          </div>
        </div>

        {/* Content Container - Simplified */}
        <motion.div
          className="relative text-center px-4 sm:px-6 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-screen py-20"
          style={{ zIndex: 25 }}
        >
          {/* Welcome message - cleaner */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, delay: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div 
              className="inline-block px-8 py-3 rounded-full relative"
              style={{
                background: 'linear-gradient(135deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 100%)',
                border: '1px solid rgba(251,191,36,0.4)',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
              }}
            >
              <div className="absolute inset-0 rounded-full opacity-50" style={{
                background: 'linear-gradient(135deg, rgba(220,38,38,0.1) 0%, rgba(251,191,36,0.1) 100%)',
              }}/>
              <motion.p
                className="text-white relative z-10"
                style={{
                  fontSize: 'clamp(0.95rem, 2.2vw, 1.15rem)',
                  fontWeight: 400,
                  letterSpacing: '0.15em',
                  textShadow: '0 2px 12px rgba(0,0,0,0.8)',
                }}
                animate={{
                  textShadow: [
                    '0 2px 12px rgba(0,0,0,0.8)',
                    '0 2px 12px rgba(251,191,36,0.3), 0 0 20px rgba(251,191,36,0.2)',
                    '0 2px 12px rgba(0,0,0,0.8)',
                  ],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                Welcome
              </motion.p>
            </div>
          </motion.div>

          {/* Main Title with enhanced traditional styling */}
          <motion.div
            className="relative mb-10"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2.2, delay: 1.2, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* Decorative backdrop with traditional pattern */}
            <div 
              className="absolute inset-0 rounded-3xl"
              style={{
                background: 'radial-gradient(ellipse 1000px 600px at center, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, transparent 80%)',
                filter: 'blur(50px)',
                transform: 'translateZ(0)',
                zIndex: -1,
              }}
            />
            
            {/* Decorative lines above and below */}
            <motion.div
              className="flex items-center justify-center mb-6 gap-4"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 1.8 }}
            >
              <div className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent via-yellow-500/60 to-yellow-500/60"/>
              <div className="w-2 h-2 rounded-full bg-yellow-500/60"/>
              <div className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent via-yellow-500/60 to-yellow-500/60"/>
            </motion.div>

            <ZenTitle />

            <motion.div
              className="flex items-center justify-center mt-6 gap-4"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 2.2 }}
            >
              <div className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent via-red-500/60 to-red-500/60"/>
              <div className="w-2 h-2 rounded-full bg-red-500/60"/>
              <div className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent via-red-500/60 to-red-500/60"/>
            </motion.div>
          </motion.div>

          {/* Tagline with traditional calligraphy feel */}
          <motion.div
            className="max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, delay: 1.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="relative inline-block">
              {/* Subtle glow effect */}
              <div 
                className="absolute inset-0 blur-xl opacity-30"
                style={{
                  background: 'radial-gradient(ellipse, rgba(251,191,36,0.4) 0%, transparent 70%)',
                }}
              />
              <p
                className="text-white/95 relative"
                style={{
                  fontSize: 'clamp(1.1rem, 2.8vw, 1.5rem)',
                  fontWeight: 300,
                  lineHeight: 2,
                  letterSpacing: '0.08em',
                  textShadow: '0 2px 20px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.7)',
                }}
              >
                16 - 17 January, IIIT Nagpur<br className="hidden sm:block" /><br></br>
                <span className="text-yellow-200/90">by UDYAM(Entrepreneurship-Cell)</span>
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Registration Section */}
      <RegisterSection />

      {/* Events Section */}
      <EventsSection />

      {/* Workshops Section - new */}
      <section id="workshops" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden" style={{background: 'linear-gradient(180deg, #0a0d12 0%, #121827 60%, transparent 100%)'}}>
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <h2 className="text-white" style={{fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 300, letterSpacing: '0.18em', textShadow: '0 0 30px rgba(0,0,0,0.6)'}}>
              Workshops
            </h2>
            <p className="text-white/70 mt-2" style={{letterSpacing: '0.12em'}}>Hands-on learning experiences curated to amplify your skills</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'VLSI Workshop', img: vlsiImg, desc: `Hands-on workshop on VLSI fundamentals, Verilog HDL, and analog & digital modelling — delivered by an IIT Professor, with insights into career options and interactive query sessions.`, link: 'https://unstop.com/college-fests/e-summit-2026-indian-institute-of-information-technology-iiit-nagpur-420099' },
              { title: 'NVIDIA Workshop', img: nvidiaImg, desc: `Hands-on workshop on deep learning essentials, GPU-accelerated model training, and practical AI demonstrations delivered by NVIDIA-certified trainer.`, link: 'https://unstop.com/workshops-webinars/nvidia-fundamentals-of-deep-learning-workshop-e-summit-2026-iiitn-1598375' },
              { title: 'IGNITE - An Advanced Line Follower workshop', img: igniteImg, desc: `Hands-on workshop on building and programming line follower robots, covering hardware integration, sensor calibration, and PID control logic using provided training kits.`, link: 'https://unstop.com/college-fests/e-summit-2026-indian-institute-of-information-technology-iiit-nagpur-420099' },
            ].map((w, i) => (
              <motion.div
                key={w.title}
                className="relative rounded-xl overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.12 }}
              >
                <motion.div
                  whileHover={{ scale: 1.03, y: -6 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="group bg-gradient-to-br from-black/60 to-black/40 rounded-xl overflow-hidden border border-transparent"
                  style={{
                    boxShadow: '0 12px 40px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.02)',
                    borderImageSlice: 1,
                    border: '1px solid rgba(255,255,255,0.03)'
                  }}
                >
                  {/* Image area: use public image (w.img) with object-cover and hover scale */}
                  <div className="relative h-48 md:h-56 w-full overflow-hidden rounded-t-xl">
                    <img
                      src={w.img}
                      alt={w.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0" style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.0) 0%, rgba(0,0,0,0.55) 70%)'}} />
                  </div>

                  <div className="p-6">
                    <h4 className="workshop-title text-white mb-3 transition-transform duration-200 transform text-xl sm:text-2xl font-extrabold tracking-tight leading-tight" style={{fontWeight: 800, textShadow: '0 6px 18px rgba(0,0,0,0.6)'}}>
                      <span className="block group-hover:text-yellow-300 transition-colors duration-200">{w.title}</span>
                    </h4>
                    <p className="workshop-desc text-white/90 transition-colors duration-200 text-sm sm:text-base" style={{lineHeight: 1.9, letterSpacing: '0.01em'}}>
                      {w.desc}
                    </p>

                    <div className="mt-6 flex items-center justify-between">
                      <span className="text-sm text-white/70" style={{letterSpacing: '0.12em'}}>Seats limited</span>
                      <a href={w.link} target="_blank" rel="noopener noreferrer" className="inline-block px-4 py-2 rounded-md text-sm font-semibold" style={{background: 'linear-gradient(90deg, rgba(220,38,38,0.12), rgba(251,191,36,0.08))', color: '#fff', border: '1px solid rgba(255,255,255,0.04)'}}>Enroll</a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Speakers Section */}
      <SpeakersSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}