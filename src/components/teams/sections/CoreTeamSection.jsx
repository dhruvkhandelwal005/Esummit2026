import React from 'react';
import { motion } from 'framer-motion';
import { sectionReveal } from '../utils/animations';
import { SectionTitle } from '../ui/SectionTitle';
import { MemberGrid } from '../ui/MemberGrid';
import teamsData from '../data/teams.json';
import '../styles/teams.css';

export function CoreTeamSection() {
  const { coreTeam } = teamsData;

  return (
    <motion.section
      className="chapter-section chapter-section--hero chapter-section--ecell"
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
    >
      <div 
        className="chapter-section-bg-texture"
        style={{
          backgroundImage: `url(${coreTeam.texture})`
        }}
      />
      <div className="chapter-section-shimmer" />
      <div className="chapter-section-glow" />
      <div className="chapter-section-overlay" />
      <div className="chapter-section-content chapter-section-content--centered">
        <SectionTitle 
          chapter={coreTeam.chapter}
          title={coreTeam.title}
          subtitle={coreTeam.subtitle}
          kanji="核"
        />
        
        <div className="member-grid-container">
          <MemberGrid members={coreTeam.members} domainId={coreTeam.id} />
        </div>
      </div>
    </motion.section>
  );
}

