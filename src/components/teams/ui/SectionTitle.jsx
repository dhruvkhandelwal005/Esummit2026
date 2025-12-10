import React from 'react';
import { motion } from 'framer-motion';
import { titleReveal, kanjiReveal } from '../utils/animations';

export function SectionTitle({ chapter, title, subtitle, kanji }) {
  return (
    <div className="section-title-wrapper">
      {kanji && (
        <motion.div
          className="section-kanji-bg"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={kanjiReveal}
        >
          {kanji}
        </motion.div>
      )}
      
      {chapter && (
        <motion.div
          className="section-chapter"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={titleReveal}
        >
          {chapter}
        </motion.div>
      )}
      
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
      >
        {title}
      </motion.h2>
      
      {subtitle && (
        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
          whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

