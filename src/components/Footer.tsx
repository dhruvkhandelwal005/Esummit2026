import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Mail, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.3 });

  const socialLinks = [
    { icon: Twitter, href: 'https://x.com/udyam_iiitn', label: 'Twitter' },
    { icon: Instagram, href: 'https://www.instagram.com/ecell_iiitn', label: 'Instagram' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/ecell-iiitn', label: 'LinkedIn' },
  ];

  return (
    <footer id="contact" ref={footerRef} className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #1a0f0f 0%, #0f0808 100%)' }}>
      {/* Washi Paper Texture */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.3'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Japanese Wave Pattern Background */}
      <div 
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='60' viewBox='0 0 120 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 30 Q 15 15, 30 30 T 60 30 T 90 30 T 120 30' fill='none' stroke='%23dc2626' stroke-width='1'/%3E%3Cpath d='M0 35 Q 15 20, 30 35 T 60 35 T 90 35 T 120 35' fill='none' stroke='%2310b981' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '120px 60px',
        }}
      />

      {/* Top Border with Japanese colors */}
      <div 
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(220, 38, 38, 0.4) 20%, rgba(16, 185, 129, 0.3) 50%, rgba(220, 38, 38, 0.4) 80%, transparent)'
        }}
      />

      {/* Subtle bamboo vertical lines accent */}
      <div className="absolute top-0 left-0 bottom-0 w-full flex justify-around opacity-[0.03] pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="w-px bg-green-500" />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          {/* Left: Email */}
          <motion.a
            href="mailto:esummit@iiitn.ac.in"
            className="flex items-center gap-2 text-neutral-300 hover:text-red-400 transition-colors group"
            whileHover={{ x: -3 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <Mail size={18} className="group-hover:scale-110 transition-transform" />
            <span className="text-sm">esummit@iiitn.ac.in</span>
          </motion.a>

          {/* Center: Japanese Characters with Copyright */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-center gap-3">
              {/* Japanese Characters */}
            
              
              {/* Copyright */}
              
              <p className="text-sm text-neutral-400">
               © 2026 E-Summit IIIT Nagpur
              </p>
            </div>
            <p className="text-xs text-neutral-500 mt-1">
             Developed by <b>Web Dev Team</b>
            </p>
          </motion.div>

          {/* Right: Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-full flex items-center justify-center text-neutral-400 hover:text-red-400 transition-all duration-300 border border-neutral-700/50 hover:border-red-500/50"
                style={{
                  background: 'rgba(30, 20, 20, 0.5)',
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon size={16} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom accent line */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-0.5"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(220, 38, 38, 0.5) 30%, rgba(16, 185, 129, 0.4) 70%, transparent)'
        }}
      />
    </footer>
  );
}
