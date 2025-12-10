import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { MapPin, Users } from 'lucide-react';

interface TimelineEvent {
  date: string;
  time: string;
  title: string;
  description: string;
  location: string;
  attendees?: string;
  side: 'left' | 'right';
  link?: string;
}

export default function TimelineSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const events: TimelineEvent[] = [
    {
      date: 'January 16, 2026',
      time: '09:00 AM',
      title: 'E-SUMMIT 2025',
      description: 'Fundamentals of Deep Learning - Build and train CNNs, RNNs, and NLP models with NVIDIA-certified instructors',
      location: 'IIIT Nagpur',
      attendees: '2000+ Registrations',
      side: 'left',
      link: '',
    },
    {
      date: 'January 16, 2026',
      time: '10:30 AM',
      title: 'E-SUMMIT 2024',
      description: 'Intense survival competition testing strategy, psychology, and decision-making under pressure',
      location: 'IIIT Nagpur',
      attendees: '1000+ Registrations',
      side: 'right',
      link: '',
    },
    {
      date: 'January 16, 2026',
      time: '12:00 PM',
      title: 'E-SUMMIT 2023',
      description: '8-hour design hackathon transforming brands through revolutionary visual identities',
      location: 'IIIT Nagpur',
      attendees: '800+ Registrations',
      side: 'left',
      link: '',
    },
    {
      date: 'January 16, 2026',
      time: '02:00 PM',
      title: 'E-SUMMIT 2022',
      description: 'Command the stage and pitch your vision to industry titans and investors',
      location: 'IIIT Nagpur',
      attendees: '500+ Registrations',
      side: 'right',
      link: 'https://esummit.vercel.app/',
    },
  ];

  return (
    <section
      id="workshops"
      ref={sectionRef}
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #0a1628 0%, #1a2f4a 50%, #0a1628 100%)',
      }}
    >
      {/* Japanese Garden Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.img 
          src="https://images.unsplash.com/photo-1762415481677-eef7573a40bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMGdhcmRlbiUyMG5pZ2h0JTIwbGFudGVybnN8ZW58MXx8fHwxNzY0ODYxMTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Japanese Garden Night Lanterns"
          className="w-full h-full object-cover"
          style={{
            objectPosition: 'center',
          }}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={isInView ? { opacity: 0.35, scale: 1 } : { opacity: 0, scale: 1.1 }}
          transition={{ duration: 2.5 }}
        />
        
        {/* Deep indigo overlay for text visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/85 via-[#1a2f4a]/80 to-[#0a1628]/85" />
        
        {/* Warm lantern glow effect */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(255,180,120,0.15) 0%, transparent 60%)',
          }}
          animate={{
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Japanese Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Soft gradient orbs for depth - brighter */}
        <div className="absolute top-20 left-10 w-[500px] h-[500px] rounded-full opacity-25"
          style={{
            background: 'radial-gradient(circle, #ff8fa3 0%, transparent 70%)',
            filter: 'blur(100px)',
          }}
        />
        <div className="absolute bottom-20 right-10 w-[600px] h-[600px] rounded-full opacity-22"
          style={{
            background: 'radial-gradient(circle, #ffaa66 0%, transparent 70%)',
            filter: 'blur(120px)',
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #e74c3c 0%, transparent 70%)',
            filter: 'blur(140px)',
          }}
        />

        {/* Simplified Wave Pattern */}
        <div className="absolute inset-0 opacity-[0.06]">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="timeline-wave" x="0" y="0" width="120" height="60" patternUnits="userSpaceOnUse">
                <path d="M0 30 Q 15 20, 30 30 T 60 30 T 90 30 T 120 30" stroke="#ff8fa3" strokeWidth="1.5" fill="none" opacity="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#timeline-wave)" />
          </svg>
        </div>
      </div>

      {/* Section Header */}
      <motion.div
        className="text-center mb-20 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        {/* Japanese kanji title */}
        <motion.div
          className="mb-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2
            className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-pink-400 to-yellow-400"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 900,
              letterSpacing: '0.05em',
              lineHeight: 1,
            }}
          >
            日程表
          </h2>
        </motion.div>

        {/* English title */}
        <motion.h3
          className="text-white/90 mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
            fontWeight: 800,
            letterSpacing: '0.05em',
          }}
        >
          E-SUMMIT Timeline
        </motion.h3>

        {/* Subtitle */}
        <motion.p
          className="text-gray-400 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.125rem)',
            lineHeight: 1.7,
          }}
        >
          Your complete journey through a day of innovation, competition, and entrepreneurshipA look back at IIITN’s flagship entrepreneurial festival — celebrating past innovations, inspiring journeys, and the milestones that shaped our vibrant startup culture.
        </motion.p>

        {/* Decorative underline */}
        <motion.div
          className="mt-6 mx-auto h-1 rounded-full"
          style={{
            width: '100px',
            background: 'linear-gradient(90deg, #e63946, #ff8c42, #e74c3c)',
          }}
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        />
      </motion.div>

      {/* Timeline */}
      <div className="max-w-5xl mx-auto relative">
        {/* Vertical line with gradient */}
        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full rounded-full"
          style={{
            background: 'linear-gradient(180deg, #e63946 0%, #ff8c42 50%, #e74c3c 100%)',
            boxShadow: '0 0 15px rgba(230, 57, 70, 0.5)',
          }}
        />

        {/* Mobile line */}
        <div className="md:hidden absolute left-6 w-0.5 h-full rounded-full"
          style={{
            background: 'linear-gradient(180deg, #e63946 0%, #ff8c42 50%, #e74c3c 100%)',
            boxShadow: '0 0 15px rgba(230, 57, 70, 0.5)',
          }}
        />

        {/* Events */}
        <div className="space-y-12">
          {events.map((event, index) => {
            const cardRef = useRef(null);
            const cardInView = useInView(cardRef, { once: true, amount: 0.3 });

            return (
              <motion.div
                key={index}
                ref={cardRef}
                className={`relative flex items-center ${
                  event.side === 'left' 
                    ? 'md:flex-row-reverse' 
                    : 'md:flex-row'
                } flex-row`}
                initial={{ opacity: 0, y: 30 }}
                animate={cardInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5 }}
              >
                {/* Event Card */}
                <motion.a
                  href={event.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full md:w-5/12 ml-12 md:ml-0 block group ${
                    event.side === 'left' ? 'md:pr-10' : 'md:pl-10'
                  }`}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    className="relative p-6 rounded-xl overflow-hidden transition-opacity duration-200 hover:opacity-90"
                    style={{
                      background: 'linear-gradient(135deg, rgba(45,30,40,0.9), rgba(60,40,50,0.9))',
                      border: '1px solid rgba(230, 100, 120, 0.25)',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    {/* Simple corner accent */}
                    <div
                      className="absolute top-0 right-0 w-20 h-20 opacity-30"
                      style={{
                        background: 'linear-gradient(135deg, transparent 50%, rgba(231, 76, 60, 0.3) 100%)',
                        borderRadius: '0 12px 0 100%',
                      }}
                    />

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Time/date removed by request */}

                      {/* Title - cleaner */}
                      <h4
                        className="mb-2 text-white"
                        style={{
                          fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
                          fontWeight: 700,
                          lineHeight: 1.3,
                        }}
                      >
                        {event.title}
                      </h4>

                      {/* Description removed — show location & attendees under the title */}
                      <div className="mt-2 flex flex-col sm:flex-row sm:items-center sm:gap-6 gap-2 text-gray-300 text-sm">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-pink-300" />
                          <span>{event.location}</span>
                        </div>
                        {event.attendees && (
                          <div className="flex items-center gap-1.5">
                            <Users className="w-4 h-4 text-orange-300" />
                            <span>{event.attendees} </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.a>

                {/* Timeline dot - simple design */}
                <motion.div
                  className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 flex items-center justify-center z-20"
                  initial={{ scale: 0 }}
                  animate={cardInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.1 }}
                >
                  <div 
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center shadow-lg"
                    style={{
                      background: 'rgba(20, 20, 25, 0.95)',
                      border: '2px solid',
                      borderColor: index < 3 ? '#e63946' : index < 5 ? '#ff8c42' : '#e74c3c',
                      boxShadow: `0 0 20px ${index < 3 ? 'rgba(230, 57, 70, 0.5)' : index < 5 ? 'rgba(255, 140, 66, 0.5)' : 'rgba(231, 76, 60, 0.5)'}`,
                    }}
                  >
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{
                        backgroundColor: index < 3 ? '#e63946' : index < 5 ? '#ff8c42' : '#e74c3c',
                        boxShadow: `0 0 8px ${index < 3 ? '#e63946' : index < 5 ? '#ff8c42' : '#e74c3c'}`,
                      }}
                    />
                  </div>
                </motion.div>

                {/* Spacer for desktop */}
                <div className="hidden md:block w-5/12" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}