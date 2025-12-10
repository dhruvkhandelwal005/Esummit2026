import { Phone, Mail } from "lucide-react";
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { ImageWithFallback } from './figma/ImageWithFallback';

// Japanese-themed Loader for Contact
function ContactLoader({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const contactBgImage = 'https://images.unsplash.com/photo-1528164344705-47542687000d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080';

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a0a0a 0%, #2a1414 50%, #1a0f0f 100%)',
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
          src={contactBgImage}
          alt="Japanese Art"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center' }}
        />
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(26,10,10,0.85) 0%, rgba(42,20,20,0.8) 50%, rgba(26,15,15,0.85) 100%)',
          }}
        />
      </motion.div>

      {/* Soft Center Glow */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, rgba(239,68,68,0.12) 0%, transparent 70%)',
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
              background: 'linear-gradient(135deg, rgba(239,68,68,0.85) 0%, rgba(185,28,28,0.9) 100%)',
              border: '3px solid rgba(239,68,68,0.8)',
              boxShadow: '0 0 50px rgba(239,68,68,0.4), inset 0 0 30px rgba(255,255,255,0.08)',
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
                <div className="text-4xl tracking-wider">連絡</div>
                <div className="text-sm mt-2 tracking-widest opacity-90">CONTACT</div>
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
              textShadow: '0 0 30px rgba(239,68,68,0.3)',
            }}
          >
            CONTACT US
          </motion.h2>
          
          <motion.p
            className="text-red-300/60 tracking-widest"
            style={{ fontSize: '0.9rem' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ delay: 0.8, duration: 2, repeat: Infinity }}
          >
            お問い合わせ • Loading...
          </motion.p>
        </motion.div>

        {/* Animated line */}
        <motion.div
          className="mt-8 mx-auto bg-gradient-to-r from-transparent via-red-500/60 to-transparent"
          style={{ height: '2px', width: '200px' }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        />
      </div>
    </motion.div>
  );
}

export default function Contact({ onNavigateToHome, onNavigateToAbout, onNavigateToSponsors, onNavigateToTeam }: { onNavigateToHome?: () => void; onNavigateToAbout?: () => void; onNavigateToSponsors?: () => void; onNavigateToTeam?: () => void } = {}) {
  const [loading, setLoading] = useState(true);

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  const contacts = [
    {
      name: "Chakshu Shetty",
      role: "Marketing Team",
      phone: "+91 8328036108",
      email: "esummit.externalrelations@iiitn.ac.in"
    },
    {
      name: "Priyanka Pawar",
      role: "Hospitality Team",
      phone: "+91 8055016110",
      email: "esummit.externalrelations@iiitn.ac.in"
    },
    {
      name: "Lakshya Rajdev",
      role: "Corporate Team",
      phone: "+91 7889296396",
      email: "esummit.externalrelations@iiitn.ac.in"
    },
    {
      name: "E-SUMMIT'26",
      role: "General Contact",
      phone: "+91 8247356294",
      email: "esummit@iiitn.ac.in"
    },
    {
      name: "Dhruv Khandelwal",
      role: "Technical Support",
      phone: "+91 9389884955",
      email: "esummit@iiitn.ac.in"
    }
  ];

  return (
    <div className="w-full min-h-screen overflow-x-hidden relative">
      <AnimatePresence mode="wait">
        {loading && <ContactLoader onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar onNavigateToHome={onNavigateToHome} onNavigateToAbout={onNavigateToAbout} onNavigateToSponsors={onNavigateToSponsors} onNavigateToTeam={onNavigateToTeam} />
          <section id="contact" className="relative min-h-screen py-24 overflow-hidden">
            {/* Dark gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-red-950" />
            
            {/* Washi paper texture overlay */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
                backgroundSize: '100px 100px'
              }} />
            </div>

            <div className="relative z-10 container mx-auto px-4 max-w-6xl">
              {/* Header */}
              <div className="text-center mb-16">
                <h2 className="text-5xl text-white mb-3 tracking-wide">
                  Contact Us
                </h2>
                <p className="text-gray-300 text-lg">
                  Reach out to Our Team
                </p>
              </div>

              {/* Contact Cards Grid */}
              <div className="mb-8">
                {/* First row - 3 cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                  {contacts.slice(0, 3).map((contact, index) => (
                    <div
                      key={index}
                      className="group relative bg-gradient-to-br from-black/60 to-black/40 backdrop-blur-sm rounded-lg p-8 border-2 border-red-400/60 hover:border-red-300 transition-all duration-500"
                    >
                      {/* Subtle glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-pink-500/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="relative z-10">
                        <h3 className="text-2xl text-white mb-2">
                          {contact.name}
                        </h3>
                        <p className="text-red-300 mb-6 text-sm">
                          {contact.role}
                        </p>
                        
                        <div className="space-y-3">
                          <a 
                            href={`tel:${contact.phone.replace(/\s/g, '')}`}
                            className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group/link"
                          >
                            <Phone className="w-4 h-4 text-red-400 group-hover/link:scale-110 transition-transform" />
                            <span className="text-sm">{contact.phone}</span>
                          </a>
                          
                          <a 
                            href={`mailto:${contact.email}`}
                            className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group/link break-all"
                          >
                            <Mail className="w-4 h-4 text-red-400 flex-shrink-0 group-hover/link:scale-110 transition-transform" />
                            <span className="text-sm">{contact.email}</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Second row - 2 cards centered */}
                <div className="flex justify-center">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl w-full">
                    {contacts.slice(3).map((contact, index) => (
                      <div
                        key={index + 3}
                        className="group relative bg-gradient-to-br from-black/60 to-black/40 backdrop-blur-sm rounded-lg p-8 border-2 border-red-400/60 hover:border-red-300 transition-all duration-500"
                      >
                        {/* Subtle glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-pink-500/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        
                        <div className="relative z-10">
                          <h3 className="text-2xl text-white mb-2">
                            {contact.name}
                          </h3>
                          <p className="text-red-300 mb-6 text-sm">
                            {contact.role}
                          </p>
                          
                          <div className="space-y-3">
                            <a 
                              href={`tel:${contact.phone.replace(/\s/g, '')}`}
                              className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group/link"
                            >
                              <Phone className="w-4 h-4 text-red-400 group-hover/link:scale-110 transition-transform" />
                              <span className="text-sm">{contact.phone}</span>
                            </a>
                            
                            <a 
                              href={`mailto:${contact.email}`}
                              className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group/link break-all"
                            >
                              <Mail className="w-4 h-4 text-red-400 flex-shrink-0 group-hover/link:scale-110 transition-transform" />
                              <span className="text-sm">{contact.email}</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Japanese character accent */}
              <div className="text-center mt-16 opacity-10">
                <p className="text-6xl text-white font-serif">お問い合わせ</p>
              </div>
            </div>

            <style>{`
              @keyframes float {
                0%, 100% {
                  transform: translateY(0) rotate(0deg);
                }
                50% {
                  transform: translateY(-30px) rotate(180deg);
                }
              }
              
              .animate-float {
                animation: float linear infinite;
              }
            `}</style>
          </section>
          
          <Footer />
        </>
      )}
    </div>
  );
}