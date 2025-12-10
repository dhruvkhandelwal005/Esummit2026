import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import speaker1 from 'figma:asset/1b27e81ac12f1e92a21dd261dc61547ac48f617f.png';
import speaker2 from 'figma:asset/11361f00b17c39e9825f2260e91e37f3f602c9d9.png';
import speaker3 from 'figma:asset/2dc1ef7c084bc3ccd0a10a13ce8f41eaa2e09e4a.png';
import speaker4 from 'figma:asset/3c284b7d11e8566f87058eadd13e9546c971261a.png';
import speaker5 from 'figma:asset/ec3f9616f6faa4d5d37506fb065c4afbdbaed9b1.png';
import speaker6 from 'figma:asset/7b8ae37a173e9f08e6e753197bbbd424f67a0545.png';
import speaker7 from 'figma:asset/455fa868b2046fbc4365205f938a807cd4e26f46.png';
import speaker8 from 'figma:asset/a2e39bfd2e6efd13cce389f9449434a8e64252fc.png';
import speaker9 from 'figma:asset/93df04955c926d226f58a7df6e2ae11cca7c1cd8.png';

const speakers = [
  {
    name: 'DR. MUNISH JINDAL',
    image: speaker1,
    title: 'Keynote Speaker',
    description: 'Leading authority in entrepreneurship and innovation with 20+ years of experience.',
  },
  {
    name: 'SHASHIKANT CHAUDHARY',
    image: speaker2,
    title: 'Industry Expert',
    description: 'Renowned industry expert specializing in business development and strategy.',
  },
  {
    name: 'DR. NANCY JUNEJA',
    image: speaker3,
    title: 'Motivational Speaker',
    description: 'Inspiring leader transforming lives through powerful motivational insights.',
  },
  {
    name: 'SALIN AGARWAL',
    image: speaker4,
    title: 'Technology Innovator',
    description: 'Pioneer in technology innovation driving digital transformation across industries.',
  },
  {
    name: 'NEHA AGARWAL',
    image: speaker5,
    title: 'Business Leader',
    description: 'Visionary business leader with expertise in scaling startups and enterprises.',
  },
  {
    name: 'SNEHA TAORI',
    image: speaker6,
    title: 'Entrepreneurship Expert',
    description: 'Expert entrepreneur guiding the next generation of business innovators.',
  },
,
];

function SpeakerCard({ speaker, index }: { speaker: typeof speakers[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={cardRef}
      className="relative group w-full"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Main Card Container */}
      <motion.div
        className="relative overflow-hidden rounded-2xl aspect-square w-full"
        style={{
          background: 'linear-gradient(135deg, #faf9f7 0%, #f5f2ed 100%)',
          boxShadow: isHovered 
            ? '0 20px 50px rgba(230, 57, 70, 0.3), 0 0 0 2px rgba(230, 57, 70, 0.4)' 
            : '0 10px 30px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)',
        }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {/* Speaker Image */}
        <motion.img
          src={speaker.image}
          alt={speaker.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
          style={{
            filter: isHovered ? 'brightness(0.3) saturate(1.2)' : 'brightness(1) saturate(1)',
          }}
          transition={{ duration: 0.4 }}
        />

        {/* Subtle Red Overlay on Hover */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(230, 57, 70, 0.85) 0%, rgba(231, 76, 60, 0.9) 100%)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />

        {/* Simple Border Frame */}
        <div className="absolute inset-0 rounded-2xl border border-black/10" />

        {/* Details Overlay - Shows on Hover */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 py-6 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Decorative Line Top */}
          <motion.div
            className="w-16 h-px mb-4 bg-white/60"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isHovered ? 1 : 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          />

          {/* Speaker Name */}
          <motion.h3
            className="text-white mb-2"
            style={{
              fontSize: 'clamp(0.95rem, 1.8vw, 1.35rem)',
              fontWeight: 700,
              letterSpacing: '0.05em',
              lineHeight: 1.2,
            }}
            initial={{ y: 15, opacity: 0 }}
            animate={isHovered ? { y: 0, opacity: 1 } : { y: 15, opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {speaker.name}
          </motion.h3>

          {/* Title */}
          <motion.p
            className="text-pink-100 mb-3"
            style={{
              fontSize: 'clamp(0.75rem, 1.1vw, 0.95rem)',
              fontWeight: 400,
              letterSpacing: '0.05em',
              lineHeight: 1.4,
            }}
            initial={{ y: 15, opacity: 0 }}
            animate={isHovered ? { y: 0, opacity: 1 } : { y: 15, opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            {speaker.title}
          </motion.p>

          {/* Description */}
          <motion.p
            className="text-white/90 max-w-[90%]"
            style={{
              fontSize: 'clamp(0.7rem, 0.95vw, 0.85rem)',
              fontWeight: 300,
              lineHeight: 1.5,
            }}
            initial={{ y: 15, opacity: 0 }}
            animate={isHovered ? { y: 0, opacity: 1 } : { y: 15, opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            {speaker.description}
          </motion.p>

          {/* Decorative Line Bottom */}
          <motion.div
            className="w-16 h-px mt-4 bg-white/60"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isHovered ? 1 : 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
          />
        </motion.div>
      </motion.div>

      {/* Name Label at Bottom - Always Visible */}
      <motion.div
        className="mt-4 text-center"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: index * 0.08 + 0.2 }}
      >
        <h3 
          style={{
            fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
            fontWeight: 600,
            letterSpacing: '0.02em',
            color: '#fef5f0',
          }}
        >
          {speaker.name}
        </h3>
        <p 
          style={{
            fontSize: 'clamp(0.75rem, 1.2vw, 0.9rem)',
            fontWeight: 400,
            color: '#ff8a95',
          }}
        >
          {speaker.title}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function SpeakersSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      ref={sectionRef}
      className="relative py-12 sm:py-16 md:py-20 lg:py-28 overflow-hidden"
      id="speakers"
      style={{
        background: 'linear-gradient(to bottom, #0f1419 0%, #1a2028 50%, #0f1419 100%)',
      }}
    >
      {/* Japanese Temple/Lantern Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Background Image */}
        <div className="absolute inset-0">
          <motion.img 
            src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGxhbnRlcm4lMjByZWR8ZW58MXx8fHwxNzMzMzU1NzI0fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Japanese Lanterns"
            className="w-full h-full object-cover"
            style={{
              objectPosition: 'center',
            }}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={isInView ? { opacity: 0.2, scale: 1 } : { opacity: 0, scale: 1.1 }}
            transition={{ duration: 2.5 }}
          />
        </div>
        
        {/* Dark Ink Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f1419]/90 via-[#1a2028]/85 to-[#0f1419]/90" />
        
        {/* Washi Paper Texture */}
        <div 
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.04' numOctaves='5' result='noise'/%3E%3CfeDiffuseLighting in='noise' lighting-color='%23000000' surfaceScale='1'%3E%3CfeDistantLight azimuth='45' elevation='60'/%3E%3C/feDiffuseLighting%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23paper)'/%3E%3C/svg%3E")`,
            backgroundSize: '300px 300px',
          }}
        />
        
        {/* Subtle Warm Glow */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(230, 57, 70, 0.15) 0%, transparent 60%)',
          }}
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      
      {/* Japanese Wave Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 10 Q 25 0, 50 10 T 100 10' stroke='%23ff6b9d' fill='none' stroke-width='0.5'/%3E%3Cpath d='M0 15 Q 25 5, 50 15 T 100 15' stroke='%23ff6b9d' fill='none' stroke-width='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 40px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-8 sm:mb-12 md:mb-16 lg:mb-20"
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {/* Main Title */}
          <motion.h2
            className="mb-3 sm:mb-4 px-4"
            style={{
              fontSize: 'clamp(2rem, 6vw, 5.5rem)',
              fontWeight: 900,
              letterSpacing: '0.05em',
              lineHeight: 1.1,
              textTransform: 'uppercase',
              color: '#fef5f0',
            }}
          >
            PAST SPEAKERS
          </motion.h2>

          {/* Japanese Subtitle */}
          <motion.p
            className="px-4"
            style={{
              fontSize: 'clamp(0.9rem, 1.8vw, 1.4rem)',
              fontWeight: 400,
              letterSpacing: '0.15em',
              color: '#ff8a95',
            }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            過去のスピーカー
          </motion.p>

          {/* Decorative Line */}
          <motion.div
            className="mx-auto mt-4 sm:mt-6 h-1 rounded-full"
            style={{
              width: 'clamp(120px, 30vw, 200px)',
              background: 'linear-gradient(90deg, transparent, #ff6b7a, transparent)',
            }}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
        </motion.div>

        {/* Speakers Grid - Fully Responsive */}
        <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-10 max-w-sm sm:max-w-none mx-auto">
          {speakers.map((speaker, index) => (
            <SpeakerCard key={speaker.name} speaker={speaker} index={index} />
          ))}
        </div>
      </div>


    </section>
  );
}