import React from 'react';
import { motion } from 'framer-motion';
import { sectionReveal } from '../utils/animations';
import { TextureBackground } from '../ui/TextureBackground';
import { SectionTitle } from '../ui/SectionTitle';

export function ChapterWrapper({ 
  chapter, 
  title, 
  subtitle, 
  texture, 
  kanji,
  children,
  className = '',
  variant = 'default'
}) {
  return (
    <motion.section
      className={`chapter-wrapper chapter-wrapper--${variant} ${className}`}
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
    >
      <TextureBackground texture={texture} className="chapter-texture" />
      
      <div className="chapter-content">
        <SectionTitle 
          chapter={chapter}
          title={title}
          subtitle={subtitle}
          kanji={kanji}
        />
        
        {children}
      </div>
    </motion.section>
  );
}

