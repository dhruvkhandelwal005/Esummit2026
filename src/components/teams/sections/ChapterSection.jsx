import React from 'react';
import { motion } from 'framer-motion';
import { sectionReveal } from '../utils/animations';
import { SectionTitle } from '../ui/SectionTitle';
import { DomainBlock } from '../ui/DomainBlock';
import teamsData from '../data/teams.json';
import '../styles/teams.css';

export function ChapterSection({ chapterId, title, subtitle, kanji, texture, domainIds }) {
  const { domains, eoc, techBackbone } = teamsData;
  
  // Get domains for this chapter (handle special cases like eoc and techBackbone)
  const chapterDomains = domainIds
    .map(id => {
      if (id === 'eoc') return eoc;
      if (id === 'web_app') return techBackbone;
      return domains.find(d => d.id === id);
    })
    .filter(Boolean);

  // Map chapter IDs to background colors
  const chapterColors = {
    chapter_b: 'linear-gradient(135deg, rgba(20, 30, 40, 0.95) 0%, rgba(30, 40, 50, 0.95) 100%)',
    chapter_c: 'linear-gradient(135deg, rgba(25, 25, 35, 0.95) 0%, rgba(35, 35, 45, 0.95) 100%)',
    chapter_d: 'linear-gradient(135deg, rgba(30, 25, 35, 0.95) 0%, rgba(40, 35, 45, 0.95) 100%)'
  };

  // If this is the Creative Core (chapter_d), ensure multimedia and digital_outreach are rendered side-by-side
  if (chapterId === 'chapter_d') {
    const multimediaIndex = chapterDomains.findIndex(d => d && d.id === 'multimedia');
    const digitalIndex = chapterDomains.findIndex(d => d && d.id === 'digital_outreach');
    if (multimediaIndex !== -1 && digitalIndex !== -1 && Math.abs(multimediaIndex - digitalIndex) !== 1) {
      // Remove digital_outreach from its position and insert it right after multimedia
      const digital = chapterDomains.splice(digitalIndex, 1)[0];
      const insertPos = chapterDomains.findIndex(d => d && d.id === 'multimedia') + 1;
      chapterDomains.splice(insertPos, 0, digital);
    }
  }

  return (
    <motion.section
      className={`chapter-section chapter-section--${chapterId}`}
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      style={{
        background: chapterColors[chapterId] || 'linear-gradient(135deg, rgba(20, 20, 30, 0.95) 0%, rgba(30, 30, 40, 0.95) 100%)'
      }}
    >
      <div className="chapter-section-bg-element" />
      <div className="chapter-section-content">
        <SectionTitle 
          chapter={title}
          title={title}
          subtitle={subtitle}
          kanji={kanji}
        />
        
        <motion.div 
          className="domain-blocks-container"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ 
            duration: 0.8,
            delay: 0.2,
            ease: [0.25, 0.1, 0.25, 1]
          }}
        >
          {chapterDomains.map((domain, index) => {
            const memberCount = domain.members?.length || 0;
            const isSmallDomain = memberCount <= 2;
            return (
              <DomainBlock 
                key={domain.id} 
                domain={domain}
                index={index}
                isSmallDomain={isSmallDomain}
              />
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
}

