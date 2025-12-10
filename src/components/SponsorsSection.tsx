import { motion, useInView, AnimatePresence } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { ImageWithFallback } from './figma/ImageWithFallback';

// Use local background image from assets
const sponsorsBgImage = new URL('../assets/bg.jpg', import.meta.url).href;

// Company logos
import vivoLogo from 'figma:asset/dd3eaefe6ce4feac21c083b5b1931280bc35d7da.png';
import lenskartLogo from 'figma:asset/f13a381c02f1903bb41bbe21634ab334211c88a3.png';
import gfgLogo from 'figma:asset/9e6082f43fbcdfb48f592a3d0f8b2613c70bdb82.png';
import codingNinjasLogo from 'figma:asset/5ed334343bef6ec9085f3aa5803055cf6a25dfd9.png';
import portronicsLogo from 'figma:asset/e6443f57836bda13a10bdf0c0867a374e22d5d03.png';
import zebronicsLogo from 'figma:asset/9e896500439d2e1bde03c1e7da1d104d85d735d0.png';
import lakmeLogo from 'figma:asset/4e26ea2d2f7a6da294eaf130db9331b5bb440a6a.png';
import saregamaLogo from 'figma:asset/b67340794a27b697d1ebb3a64fb94febae6688f7.png';
import sbiLogo from 'figma:asset/460ba3a3368b7f8600e614334085795d9a5598c4.png';
import tcsLogo from 'figma:asset/2b0d9494f0c5726a9759353b8ded0be218c0bbf0.png';
import appxbuildLogo from 'figma:asset/4806376618b35a15dd6eafa2a3005ff6b30c48fe.png';
import vedicValleyLogo from 'figma:asset/f12b8b90cc1120ea62e2a92dffd2a0a4a6f1be87.png';
import abhibusLogo from 'figma:asset/954f5c2de8030cfe3f587d2cfe8997577b5dadea.png';
import stockgroLogo from 'figma:asset/41774466939a4c1b452c34ddcfab8238786a3a72.png';
import synoriqLogo from 'figma:asset/3ef31b223bb8bd8dabdd7afee701f17941a7e270.png';
import wolframLogo from 'figma:asset/4c27a4baec89adb205673bac5d8f760e94591b7b.png';
import hclLogo from 'figma:asset/2ad37c4483d2e5525082082769680bfb78480889.png';

// Japanese-themed Loader for Sponsors
function SponsorsLoader({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1614 50%, #0f0c0a 100%)',
      }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Beautiful Japanese Background Image */}
      <motion.div 
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 0.25, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <ImageWithFallback 
          src={sponsorsBgImage}
          alt="Japanese Cherry Blossoms"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center' }}
        />
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(10,10,10,0.85) 0%, rgba(26,22,20,0.8) 50%, rgba(15,12,10,0.85) 100%)',
          }}
        />
      </motion.div>

      {/* Soft Center Glow */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, rgba(56,189,248,0.12) 0%, transparent 70%)',
        }}
        animate={{
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Main content */}
      <div className="relative z-10 text-center px-4">
        {/* Traditional seal animation */}
        <motion.div
          className="mb-8 inline-block"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <div 
            className="w-32 h-32 rounded-2xl flex items-center justify-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(56,189,248,0.85) 0%, rgba(14,165,233,0.9) 100%)',
              border: '3px solid rgba(56,189,248,0.8)',
              boxShadow: '0 0 50px rgba(56,189,248,0.4), inset 0 0 30px rgba(255,255,255,0.08)',
            }}
          >
            {/* Animated glow */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)',
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.4, 0, 0.4],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            
            {/* Japanese characters */}
            <div className="relative z-10">
              <motion.div 
                className="text-white text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <div className="text-4xl tracking-wider">峠谷</div>
                <div className="text-sm mt-2 tracking-widest opacity-90">E-SUMMIT</div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Loading text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <motion.h2
            className="text-white mb-3"
            style={{
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              fontWeight: 300,
              letterSpacing: '0.2em',
              textShadow: '0 0 30px rgba(56,189,248,0.3)',
            }}
          >
            OUR SPONSORS
          </motion.h2>
          
          <motion.p
            className="text-cyan-300/60 tracking-widest"
            style={{ fontSize: '0.9rem' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ delay: 0.8, duration: 2, repeat: Infinity }}
          >
            スポンサー • Loading...
          </motion.p>
        </motion.div>

        {/* Animated line */}
        <motion.div
          className="mt-8 mx-auto bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent"
          style={{ height: '2px', width: '200px' }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        />
      </div>
    </motion.div>
  );
}

export default function SponsorsSection({ onNavigateToHome, onNavigateToAbout, onNavigateToTeam, onNavigateToContact }: { onNavigateToHome?: () => void; onNavigateToAbout?: () => void; onNavigateToTeam?: () => void; onNavigateToContact?: () => void }) {
  const [loading, setLoading] = useState(true);
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false });
  const isHeaderInView = useInView(headerRef, { once: false });

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  // Sponsors data
  const sponsors = [
    { name: 'VIVO', category: 'Technology', logo: vivoLogo, url: 'https://www.vivo.com/' },
    { name: 'Lenskart', category: 'E-commerce', logo: lenskartLogo, url: 'https://www.lenskart.com/' },
    { name: 'GeeksforGeeks', category: 'EdTech', logo: gfgLogo, url: 'https://www.geeksforgeeks.org/' },
    { name: 'Coding Ninjas', category: 'EdTech', logo: codingNinjasLogo, url: 'https://www.codingninjas.com/' },
    { name: 'Portronics', category: 'Electronics', logo: portronicsLogo, url: 'https://www.portronics.com/' },
    { name: 'Zebronics', category: 'Electronics', logo: zebronicsLogo, url: 'https://zebronics.com/' },
    { name: 'Lakmé', category: 'Beauty', logo: lakmeLogo, url: 'https://www.lakmeindia.com/' },
    { name: 'Saregama', category: 'Entertainment', logo: saregamaLogo, url: 'https://www.saregama.com/' },
    { name: 'State Bank Of India', category: 'Banking', logo: sbiLogo, url: 'https://www.sbi.co.in/' },
    { name: 'TCS', category: 'IT Services', logo: tcsLogo, url: 'https://www.tcs.com/' },
    { name: 'AppXBuild', category: 'Software', logo: appxbuildLogo, url: 'https://appxbuildtech.com/' },
    { name: 'Vedic Valley', category: 'Wellness', logo: vedicValleyLogo, url: 'https://vedicvalley.com/' },
    { name: 'AbhiBus', category: 'Travel', logo: abhibusLogo, url: 'https://www.abhibus.com/' },
    { name: 'Synoriq', category: 'Technology', logo: synoriqLogo, url: 'https://www.synoriq.com/' },
    { name: 'Wolfram Alpha', category: 'Research', logo: wolframLogo, url: 'https://www.wolfram.com/' },
    { name: 'HCL Tech', category: 'IT Services', logo: hclLogo, url: 'https://www.hcltech.com/' },
  ];

  return (
    <div className="w-full min-h-screen overflow-x-hidden relative bg-black">
      <AnimatePresence mode="wait">
        {loading && <SponsorsLoader onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar onNavigateToHome={onNavigateToHome} onNavigateToAbout={onNavigateToAbout} onNavigateToTeam={onNavigateToTeam} onNavigateToContact={onNavigateToContact} />
          
          <motion.section
            ref={sectionRef}
            className="relative min-h-screen py-32 px-4 sm:px-6 lg:px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Background Image - Very Visible */}
            <div className="absolute inset-0 z-0">
              <img
                src={sponsorsBgImage}
                alt="Japanese Cherry Blossoms"
                className="w-full h-full object-cover"
                style={{ 
                  objectPosition: 'center',
                  opacity: 0.5
                }}
              />
              {/* Lighter overlay */}
              <div 
                className="absolute inset-0" 
                style={{
                  background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.5))'
                }}
              />
            </div>

            {/* Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto">
              {/* Section Header */}
              <div className="text-center mb-16">
                {/* Japanese Subtitle */}
                <motion.div
                  className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-sm mb-6"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <span className="text-amber-400 tracking-[0.3em]" style={{ fontSize: '0.85rem', fontWeight: 400 }}>
                    過去のスポンサー
                  </span>
                </motion.div>

                {/* Main Title */}
                <motion.h1
                  className="text-white mb-6"
                  style={{
                    fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                    fontWeight: 300,
                    letterSpacing: '0.2em',
                    textShadow: '0 4px 20px rgba(0,0,0,0.8)',
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  OUR SPONSORS
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                  className="text-white/70 max-w-2xl mx-auto mb-8"
                  style={{ fontSize: '1.1rem', letterSpacing: '0.08em', lineHeight: 1.8 }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  Honoring our valued partners who made E-Summit possible
                </motion.p>

                {/* Decorative Line */}
                <motion.div
                  className="flex items-center justify-center gap-4"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.7 }}
                >
                  <div className="h-px w-24 bg-gradient-to-r from-transparent via-amber-500/50 to-amber-500/50" />
                  <div className="w-2 h-2 rounded-full bg-amber-500/70" />
                  <div className="h-px w-24 bg-gradient-to-l from-transparent via-amber-500/50 to-amber-500/50" />
                </motion.div>
              </div>

              {/* Sponsors Grid - 4 per line */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                {sponsors.map((sponsor, index) => (
                  <motion.a
                    key={`sponsor-${sponsor.name}-${index}`}
                    href={sponsor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                  >
                    {/* Card Container - upgraded styling */}
                    <div
                      className="relative rounded-2xl overflow-hidden transition-all duration-300"
                      style={{
                        background: 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))',
                        border: '1px solid rgba(255,255,255,0.06)',
                        boxShadow: '0 16px 50px rgba(2,6,23,0.6), inset 0 -6px 30px rgba(255,255,255,0.02)',
                        backdropFilter: 'blur(6px) saturate(120%)',
                      }}
                    >
                      {/* Decorative top accent */}
                      <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #f59e0b, #fbbf24)' }} />

                      {/* Logo area: centered white pill to keep logos consistent */}
                      <div className="relative h-44 flex items-center justify-center p-6 border-b border-transparent bg-transparent">
                        {sponsor.logo ? (
                          // Darker, funkier gradient frame with visible border and stronger depth
                          <div
                            className="rounded-xl p-1 transition-transform duration-300 group-hover:scale-105"
                            style={{
                              // darker, moodier frame matching the page background
                              background: 'conic-gradient(from 180deg, #071027, #0b1220, #0f1724, #ef4444)',
                              boxShadow: '0 18px 46px rgba(2,6,23,0.65), 0 8px 22px rgba(14,165,233,0.04)'
                            }}
                          >
                            <div
                              className="bg-white rounded-lg p-3 flex items-center justify-center transition-shadow duration-300"
                              style={{
                                minWidth: 140,
                                // keep requested blue border but strengthen visibility with a subtle bluish background and inset glow
                                border: '2px solid #000000ff',
                                background: 'linear-gradient(180deg, #ffffff 0%, #f3f8ff 100%)',
                                boxShadow: 'inset 0 0 0 3px rgba(10,26,47,0.08), inset 0 6px 18px rgba(10,26,47,0.12), 0 20px 44px rgba(2,6,23,0.56)'
                              }}
                            >
                               <img
                                 src={sponsor.logo}
                                 alt={sponsor.name}
                                 className="max-h-28 max-w-full object-contain transition-transform duration-500"
                                 style={{ filter: 'drop-shadow(0 14px 36px rgba(10,26,47,0.6))' }}
                               />
                             </div>
                           </div>
                        ) : (
                          <div
                            className="text-gray-50 transition-colors duration-300 text-center px-6"
                            style={{
                              fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                              fontWeight: 700,
                              letterSpacing: '0.04em',
                            }}
                          >
                            {sponsor.name}
                          </div>
                        )}
                      </div>

                      {/* Bottom Section - name & category */}
                      <div
                        className="relative p-5 text-center"
                        style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.005))' }}
                      >
                        <p
                          className="text-white/90 group-hover:text-amber-300 transition-colors duration-300"
                          style={{
                            fontSize: '1.05rem',
                            letterSpacing: '0.05em',
                            fontWeight: 600,
                          }}
                        >
                          {sponsor.name}
                        </p>
                        <p className="text-white/60 mt-1" style={{ fontSize: '0.85rem' }}></p>
                      </div>

                      {/* Bottom Accent Line */}
                      <div
                        className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-400"
                        style={{
                          background: 'linear-gradient(to right, #f59e0b, #fbbf24, #f59e0b)',
                        }}
                      />

                      {/* Corner Accents (kept) */}
                      <div
                        className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ borderColor: '#f59e0b' }}
                      />
                      <div
                        className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ borderColor: '#f59e0b' }}
                      />
                      <div
                        className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ borderColor: '#f59e0b' }}
                      />
                      <div
                        className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ borderColor: '#f59e0b' }}
                      />
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Thank You Message */}
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                <div 
                  className="inline-block px-10 py-5 rounded-2xl border backdrop-blur-md relative overflow-hidden"
                  style={{
                    borderColor: 'rgba(251, 191, 36, 0.3)',
                    background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.1), rgba(217, 119, 6, 0.05))',
                  }}
                >
                  {/* Animated glow */}
                  <motion.div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(to right, transparent, rgba(251, 191, 36, 0.15), transparent)',
                    }}
                    animate={{
                      x: ['-100%', '100%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                  />
                  
                  <p
                    className="text-white relative z-10"
                    style={{ fontSize: '1.2rem', letterSpacing: '0.15em', fontWeight: 300 }}
                  >
                    感謝 • Thank you for your support
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.section>

          <Footer />
        </>
      )}
    </div>
  );
}