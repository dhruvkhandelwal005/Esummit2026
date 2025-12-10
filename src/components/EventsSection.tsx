import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Calendar, ArrowRight, Users, Trophy, Clock } from 'lucide-react';
import nvidiaDltImage from 'figma:asset/a2c513fe77a3edb81bbbc613cbe41046cbb1566f.png';
import squidGameImage from 'figma:asset/227cfd721b6e5d6b7fd04d795e467c455eb92905.png';
import rebrandingWarsImage from 'figma:asset/aee57a774fd682601fb5896a08f344622037336b.png';
import innovateXImage from 'figma:asset/b87899ab3340793b31d1598f970a75e5403c673b.png';
import maximizeImage from 'figma:asset/95f9195d558cd228f41f29beb39e545c6c4d4ee8.png';
import startupStreetImage from 'figma:asset/1130ae4f83fe24bc3578ea30a9d9e1a45864c0c8.png';
import bizconImage from 'figma:asset/3d13b51e2f722212a55c86c2bf8332dcadbf3152.png';

const events = [
 
  {
    id: 2,
    title: 'SQUID GAME: AFTERMATH',
    subtitle: 'Will You Survive the Ultimate Challenge?',
    description: 'Enter the arena where strategy, survival, and psychology collide. Face off in iconic games reimagined for real-world competition—where one wrong move could eliminate you. Navigate alliances, decode patterns, and outwit your opponents.',
    image: squidGameImage,
    date: 'January 16, 2026',
    time: '10:00 AM - 5:00 PM',
    category: 'Competition',
    participants: '100 players',
    color: '#ef4444',
  },
  {
    id: 3,
    title: 'Rebranding Wars',
    subtitle: 'Can You Spot the Brand Evolution?',
    description: 'Unleash your creative genius in this high-octane design hackathon. Transform struggling brands into market leaders through revolutionary visual identities, compelling narratives, and strategic positioning.',
    image: rebrandingWarsImage,
    date: 'Round 1: December 6 (Online), Round 2: January 16, 2026',
    time: '9:00 AM - 5:00 PM',
    category: 'Design Hackathon',
    participants: 'Team Size : 2 - 5 Members',
    color: '#ff8c42',
  },
  {
    id: 4,
    title: 'INNOVATEX PITCH',
    subtitle: 'Command the Room, Claim Your Throne',
    description: 'Step into the spotlight where visionaries become victors. Face a panel of industry titans, defend your vision with unwavering conviction, and prove you have the innovation to build the next market disruptor.',
    image: innovateXImage,
    date: 'Round 1 – AI-VC Pitch Round (Online) ,Round 2 – Grand Finale (Offline) : January 16, 2026',
    time: '11:00 AM - 3:00 PM',
    category: 'Pitch Competition',
    participants: '20 startups',
    color: '#f59e0b',
  },
  {
    id: 5,
    title: 'MAXIMIZE',
    subtitle: 'Master the Bull & Bear Markets',
    description: 'Enter the electrifying realm of online trading where fortunes are made in milliseconds. Read market signals, analyze price movements, execute strategic trades, and manage risk like a Wall Street pro.',
    image: maximizeImage,
    date: 'January 12-19, 2026',
    time: 'All Day',
    category: 'Trading Simulation',
    participants: '60 traders',
    color: '#10b981',
  },
  {
    id: 6,
    title: 'STARTUP STREET',
    subtitle: 'Where Entrepreneurs Meet Opportunity',
    description: 'An immersive marketplace where aspiring entrepreneurs showcase ventures, network with industry leaders, and discover partnership opportunities. Pitch to investors, learn from successful founders, and forge connections.',
    image: startupStreetImage,
    date: 'January 16, 2026',
    time: '10:00 AM',
    category: 'Startup Expo',
    participants: '1-4 members',
    color: '#ec4899',
  },
  {
    id: 7,
    title: 'BIZCON',
    subtitle: 'Strategic Thinking Meets Business Warfare',
    description: 'Step into the arena where business strategy becomes a high-stakes game. Think ten moves ahead, anticipate competitor reactions, and execute flawless strategies in real-time simulations.',
    image: bizconImage,
    date: 'January 16, 2026',
    time: '9:00 AM ',
    category: 'Business Strategy',
    participants: '50 competitors',
    color: '#06b6d4',
  },
];

function EventCard({ event, index }: { event: typeof events[0]; index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.15 });
  const isReversed = index % 2 === 1;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="mb-32 last:mb-0 group"
    >
      <div className={`grid lg:grid-cols-2 gap-16 items-center ${isReversed ? 'lg:grid-flow-dense' : ''}`}>
        {/* Image Side */}
        <motion.div 
          className={`relative ${isReversed ? 'lg:col-start-2' : ''}`}
          initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isReversed ? 50 : -50 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative">
            {/* Floating Background Glow */}
            <motion.div
              className="absolute -inset-8 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{
                background: `radial-gradient(circle, ${event.color}40 0%, transparent 70%)`,
                filter: 'blur(40px)',
              }}
            />

            {/* Image Container - set explicit responsive height so images crop reliably */}
            <div className="relative overflow-hidden rounded-2xl shadow-2xl h-56 sm:h-64 md:h-72 lg:h-80 xl:h-96">
              <motion.img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
              
              {/* Gradient Overlay */}
              <div 
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to top, ${event.color}80 0%, transparent 60%)`,
                }}
              />

              {/* Category Badge */}
              <motion.div 
                className="absolute top-6 right-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
               
              </motion.div>

              {/* Event Number */}
              <motion.div 
                className="absolute bottom-6 left-6"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
               
              </motion.div>
            </div>

            {/* Decorative Border Element */}
            <motion.div 
              className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ 
                background: `linear-gradient(135deg, ${event.color}30, transparent)`,
                border: `2px solid ${event.color}40`,
              }}
            />
          </div>
        </motion.div>

        {/* Content Side */}
        <motion.div 
          className={`${isReversed ? 'lg:col-start-1 lg:row-start-1' : ''}`}
          initial={{ opacity: 0, x: isReversed ? -50 : 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isReversed ? -50 : 50 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Event Number Label */}
          <motion.div
            className="inline-block mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span 
              className="text-sm tracking-[0.3em] uppercase opacity-60"
              style={{ color: event.color }}
            >
              Event {String(index + 1).padStart(2, '0')}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h3 
            className="text-white mb-4"
            style={{ 
              fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.15,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {event.title}
          </motion.h3>

          {/* Subtitle */}
          <motion.p 
            className="mb-6 italic"
            style={{ 
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: event.color,
              opacity: 0.9,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {event.subtitle}
          </motion.p>

          {/* Description */}
          <motion.p 
            className="text-white/70 mb-8 leading-relaxed"
            style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            {event.description}
          </motion.p>

          {/* Event Meta Info */}
          <motion.div 
            className="flex flex-wrap gap-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="flex items-center gap-2 text-white/60">
              <Calendar size={18} style={{ color: event.color }} />
              <span className="text-sm">{event.date}</span>
            </div>
            
            <div className="flex items-center gap-2 text-white/60">
              <Clock size={18} style={{ color: event.color }} />
              <span className="text-sm">{event.time}</span>
            </div>
            
            <div className="flex items-center gap-2 text-white/60">
              <Users size={18} style={{ color: event.color }} />
              <span className="text-sm">{event.participants}</span>
            </div>
          </motion.div>

          {/* CTA Button */}
          <motion.button
            className="group/btn flex items-center gap-3 px-6 py-3 rounded-lg text-white transition-all"
            style={{ 
              backgroundColor: `${event.color}40`,
              border: `2px solid ${event.color}`,
            }}
            whileHover={{ 
              backgroundColor: event.color,
              scale: 1.03,
            }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
          <a 
  href="https://unstop.com/college-fests/e-summit-2026-indian-institute-of-information-technology-iiit-nagpur-420099" 
  target="_blank" 
  rel="noopener noreferrer"
>
  <span className="tracking-wide">Register Now</span>
</a>
            <ArrowRight 
              size={18} 
              className="transition-transform group-hover/btn:translate-x-1" 
            />
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function EventsSection() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section 
      className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
      id="events"
    >
      {/* Strong Japanese-Inspired Background */}
      <div className="absolute inset-0 -z-10">
        {/* Deep Japanese Ocean Teal */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1f1f] via-[#0d2d2d] to-[#081818]" />
        
        {/* Large Rising Sun/Moon Background */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #ff6b6b 0%, #ff8787 30%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />

        {/* Prominent Washi Paper Texture Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.15] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.04' numOctaves='5' result='noise'/%3E%3CfeDiffuseLighting in='noise' lighting-color='%23ffffff' surfaceScale='2'%3E%3CfeDistantLight azimuth='45' elevation='60'/%3E%3C/feDiffuseLighting%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23paper)'/%3E%3C/svg%3E")`,
            backgroundSize: '300px 300px',
          }}
        />

        {/* Large Animated Seigaiha Wave Pattern */}
        <div className="absolute inset-0 opacity-25">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="seigaiha" x="0" y="0" width="150" height="75" patternUnits="userSpaceOnUse">
                {/* Traditional Japanese wave arcs */}
                <g stroke="#ff6b6b" strokeWidth="1.5" fill="none">
                  <path d="M0,75 Q18.75,45 37.5,60 Q56.25,75 75,75" opacity="0.4"/>
                  <path d="M0,75 Q18.75,50 37.5,65 Q56.25,80 75,80" opacity="0.3"/>
                  <path d="M0,75 Q18.75,55 37.5,70 Q56.25,85 75,85" opacity="0.2"/>
                  
                  <path d="M37.5,60 Q56.25,30 75,45 Q93.75,60 112.5,60" opacity="0.4"/>
                  <path d="M37.5,65 Q56.25,35 75,50 Q93.75,65 112.5,65" opacity="0.3"/>
                  <path d="M37.5,70 Q56.25,40 75,55 Q93.75,70 112.5,70" opacity="0.2"/>
                  
                  <path d="M75,45 Q93.75,15 112.5,30 Q131.25,45 150,45" opacity="0.4"/>
                  <path d="M75,50 Q93.75,20 112.5,35 Q131.25,50 150,50" opacity="0.3"/>
                  <path d="M75,55 Q93.75,25 112.5,40 Q131.25,55 150,55" opacity="0.2"/>
                </g>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#seigaiha)" />
          </svg>
        </div>

        {/* Prominent Mount Fuji Silhouette */}
        <div className="absolute bottom-0 left-0 right-0 opacity-30">
          <svg viewBox="0 0 1440 600" className="w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="mountain-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1a0d2e" />
                <stop offset="40%" stopColor="#2d1f3d" />
                <stop offset="100%" stopColor="#0d0416" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Main Fuji peak */}
            <path d="M0 600 L 0 400 Q 200 350, 400 300 L 600 150 L 720 80 L 840 150 L 1040 300 Q 1240 350, 1440 400 L 1440 600 Z" 
              fill="url(#mountain-grad)" 
              opacity="0.8"/>
            {/* Snow cap */}
            <path d="M660 180 L 720 80 L 780 180 Z" fill="#e8d5f2" opacity="0.3"/>
            {/* Mountain ranges */}
            <path d="M0 600 L 0 480 Q 150 450, 300 480 L 450 420 L 550 480 Q 700 450, 900 480 L 1050 450 L 1200 480 Q 1320 460, 1440 480 L 1440 600 Z" 
              fill="#1a0d2e" 
              opacity="0.6"/>
          </svg>
        </div>

        {/* Gradient Overlays for Depth */}
        <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-[#1a0a1f] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0d0416] to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-24"
        >
          <motion.div
            className="inline-block mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isHeaderInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm">
              <Trophy size={16} className="text-yellow-400" />
              <span className="text-white/70 text-sm tracking-widest uppercase">Featured Events</span>
            </div>
          </motion.div>

          <motion.h2 
            className="text-white mb-6"
            style={{ 
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: 900,
              lineHeight: 1.1,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Event Lineup
          </motion.h2>
          
          <motion.p 
            className="text-white/60 max-w-2xl mx-auto leading-relaxed" 
            style={{ fontSize: 'clamp(1rem, 2vw, 1.125rem)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Seven signature events designed to test your skills, expand your network, 
            and push the boundaries of innovation
          </motion.p>

          {/* Decorative Line with Japanese Style */}
          <motion.div
            className="w-24 h-1 mx-auto mt-8 rounded-full"
            style={{ background: 'linear-gradient(90deg, #ff6b6b, #ffb5d8)' }}
            initial={{ width: 0 }}
            animate={isHeaderInView ? { width: 96 } : { width: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          />
        </motion.div>

        {/* Events List */}
        <div>
          {events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}