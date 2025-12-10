import React from 'react';
import { motion } from 'framer-motion';
import { cardReveal } from '../utils/animations';
import { MemberGrid } from './MemberGrid';
import '../styles/teams.css';

export function DomainBlock({ domain, index = 0, isSmallDomain = false }) {
  const isWebApp = domain.id === 'web_app';
  const memberCount = domain.members?.length || 0;
  const isSmall = isSmallDomain || memberCount <= 2;
  
  return (
    <motion.div
      className={`domain-block ${isWebApp ? 'domain-block--featured' : ''} ${isSmall ? 'domain-block--small' : ''}`}
      variants={cardReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.25, 0.1, 0.25, 1]
      }}
    >
      <div 
        className="domain-block-bg"
        style={{ backgroundImage: `url(${domain.texture})` }}
      />
      <div className="domain-block-overlay" />
      <div className="domain-block-shimmer" />
      <div className="domain-block-glow" />
      
      <div className="domain-block-content">
        <h3 className="domain-block-title">{domain.title}</h3>
        {domain.subtitle && (
          <p className="domain-block-subtitle">{domain.subtitle}</p>
        )}
        
        <div className="domain-block-members">
          <MemberGrid members={domain.members} domainId={domain.id} />
        </div>
      </div>
    </motion.div>
  );
}

