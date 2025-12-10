import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

// local E-Cell logo
const ecellImage = new URL('../assets/ecell.png', import.meta.url).href;

export default function Navbar({ onNavigateToAbout, onNavigateToHome, onNavigateToSponsors, onNavigateToTeam, onNavigateToContact }: { onNavigateToAbout?: () => void; onNavigateToHome?: () => void; onNavigateToSponsors?: () => void; onNavigateToTeam?: () => void; onNavigateToContact?: () => void } = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home', jp: 'ホーム', type: 'page' },
    { name: 'About', href: '#about', jp: '概要', type: 'page' },
    { name: 'Sponsors', href: '#sponsors', jp: 'スポンサー', type: 'page' },
    { name: 'Team', href: '#team', jp: 'チーム', type: 'page' },
    { name: 'Contact', href: '#contact', jp: 'お問い合わせ', type: 'page' },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Fixed Navbar - Always Visible */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        {/* Simple solid background with subtle blur */}
        <div 
          className="relative backdrop-blur-md border-b border-white/5"
          style={{
            background: 'rgba(10, 5, 15, 0.88)',
          }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 lg:h-18">
              {/* Logo - Simple hover */}
              <a 
                href="#home" 
                className="hover:opacity-80 transition-opacity duration-200"
                onClick={(e) => {
                  if (onNavigateToHome) {
                    e.preventDefault();
                    onNavigateToHome();
                  }
                }}
              >
                <img src={ecellImage} alt="E-Cell Logo" className="h-10 w-auto object-contain" />
              </a>

              {/* Desktop Navigation - Simple and clean */}
              <div className="hidden lg:flex items-center gap-10">
                {navLinks.map((link) => {
                  const handleClick = (e: React.MouseEvent) => {
                    // Handle page navigation
                    if (link.name === 'About' && onNavigateToAbout) {
                      e.preventDefault();
                      onNavigateToAbout();
                    } else if (link.name === 'Home' && onNavigateToHome) {
                      e.preventDefault();
                      onNavigateToHome();
                    } else if (link.name === 'Sponsors' && onNavigateToSponsors) {
                      e.preventDefault();
                      onNavigateToSponsors();
                    } else if (link.name === 'Team' && onNavigateToTeam) {
                      e.preventDefault();
                      onNavigateToTeam();
                    } else if (link.name === 'Contact' && onNavigateToContact) {
                      e.preventDefault();
                      onNavigateToContact();
                    } else if (link.type === 'scroll') {
                      // Handle scroll navigation for sections on current page
                      e.preventDefault();
                      const sectionId = link.href.substring(1); // Remove the # from href
                      scrollToSection(sectionId);
                    }
                  };

                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={handleClick}
                      className="group relative"
                    >
                      {/* Simple text with hover */}
                      <span className="text-gray-300 hover:text-white transition-colors duration-200" style={{ fontSize: '0.95rem', fontWeight: 500 }}>
                        {link.name}
                      </span>
                      
                      {/* Japanese subtitle - More visible */}
                      <span 
                        className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap" 
                        style={{ 
                          fontSize: '.75rem',
                          fontWeight: 500,
                          textShadow: '0 2px 8px rgba(0,0,0,0.8)',
                          letterSpacing: '0.05em'
                        }}
                      >
                        {link.jp}
                      </span>
                      
                      {/* Simple underline */}
                      <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-red-400 group-hover:w-full transition-all duration-200" />
                    </a>
                  );
                })}
              </div>

              {/* Register Button - Clean and simple */}
              <a 
                href="https://unstop.com/college-fests/e-summit-2026-indian-institute-of-information-technology-iiit-nagpur-420099"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:block px-5 py-2 bg-red-600 hover:bg-red-500 text-white rounded-md transition-colors duration-200"
                style={{ fontSize: '0.9rem', fontWeight: 500 }}
              >
                Register
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden text-white p-2 hover:bg-white/5 rounded-md transition-colors duration-200"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
          
          {/* Subtle bottom accent line */}
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent" />
        </div>
      </motion.nav>

      {/* Mobile Menu - Cleaner design */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] bg-black/96 backdrop-blur-lg lg:hidden pt-20"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="flex flex-col items-center justify-center h-full gap-8 px-8">
              {navLinks.map((link, index) => {
                const handleClick = (e: React.MouseEvent) => {
                  setMobileMenuOpen(false);
                  // Handle page navigation
                  if (link.name === 'About' && onNavigateToAbout) {
                    e.preventDefault();
                    onNavigateToAbout();
                  } else if (link.name === 'Home' && onNavigateToHome) {
                    e.preventDefault();
                    onNavigateToHome();
                  } else if (link.name === 'Sponsors' && onNavigateToSponsors) {
                    e.preventDefault();
                    onNavigateToSponsors();
                  } else if (link.name === 'Team' && onNavigateToTeam) {
                    e.preventDefault();
                    onNavigateToTeam();
                  } else if (link.name === 'Contact' && onNavigateToContact) {
                    e.preventDefault();
                    onNavigateToContact();
                  } else if (link.type === 'scroll') {
                    // Handle scroll navigation for sections on current page
                    e.preventDefault();
                    const sectionId = link.href.substring(1); // Remove the # from href
                    scrollToSection(sectionId);
                  }
                };

                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={handleClick}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="flex flex-col items-center gap-1"
                  >
                    <span className="text-white text-2xl hover:text-red-400 transition-colors" style={{ fontWeight: 500 }}>
                      {link.name}
                    </span>
                    <span className="text-gray-500 text-sm">
                      {link.jp}
                    </span>
                  </motion.a>
                );
              })}
              
              <motion.a
                href="https://unstop.com/college-fests/e-summit-2026-indian-institute-of-information-technology-iiit-nagpur-420099"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 px-10 py-3 bg-red-600 hover:bg-red-500 text-white rounded-md transition-colors"
                style={{ fontSize: '1rem', fontWeight: 500 }}
              >
                Register
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}