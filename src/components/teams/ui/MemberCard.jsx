import React from 'react';
import { motion } from 'framer-motion';
import { memberItem } from '../utils/animations';
import '../styles/teams.css';

export function MemberCard({ member, index, domainId }) {
  // Generate unique key from member data
  const uniqueKey = member.id || `${member.name}-${member.role}-${index}`;
  const isWebApp = domainId === 'web_app';

  return (
    <motion.div
      className="member-card"
      variants={memberItem}
      custom={index}
      transition={{ 
        duration: 0.7,
        ease: [0.25, 0.1, 0.25, 1]
      }}
    >
      {/* Ink stroke frame */}
      <div className="member-card-frame" />
      
      {/* Ink edges border */}
      <div className="member-card-ink-border" />
      
      {/* Vignette overlay */}
      <div className="member-card-vignette" />
      
      {/* Glass depth effect */}
      <div className="member-card-glass" />
      
      {/* Sumi-e brush texture */}
      <div className="member-card-brush-texture" />
      
      {/* Paper grain noise */}
      <div className="member-card-grain" />
      
      {/* Glassmorphic shine */}
      <div className="member-card-shine" />
      
      <div className="member-card-image">
        <img
          src={member.image}
          alt={member.imageAlt || `${member.name} - ${member.role}`}
          loading="lazy"
          style={{ display: 'block' }}
          onError={(e) => {
            // Show placeholder only if image fails to load
            console.warn(`Failed to load image: ${member.image} for ${member.name}`);
            const placeholder = document.createElement('div');
            placeholder.className = 'member-card-image-placeholder';
            placeholder.innerHTML = `<span>${member.name.charAt(0)}</span>`;
            e.target.parentElement.appendChild(placeholder);
            e.target.style.display = 'none';
          }}
        />
        <div className="member-card-image-overlay" />
      </div>
      
      <div className="member-card-info">
        <motion.div 
          className="member-card-name"
          whileHover={{ y: -3, color: '#ffffff' }}
          transition={{ duration: 0.3 }}
        >
          {member.name}
        </motion.div>
        <div className="member-card-role-wrapper">
          <motion.div 
            className="member-card-role"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            {member.role}
          </motion.div>
          <div className="member-card-role-underline" />
        </div>
        
        {/* Social Links - Only for web_app domain - Always show container */}
        {isWebApp && (
          <div className="member-card-social">
            {member.github ? (
              <a
                href={member.github}
                target="_blank"
                rel="noopener noreferrer"
                className="member-card-social-btn member-card-social-btn--github"
                aria-label={`${member.name}'s GitHub`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            ) : (
              <div className="member-card-social-btn member-card-social-btn--github member-card-social-btn--disabled" aria-label="GitHub link not available">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </div>
            )}
            {member.linkedin ? (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="member-card-social-btn member-card-social-btn--linkedin"
                aria-label={`${member.name}'s LinkedIn`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            ) : (
              <div className="member-card-social-btn member-card-social-btn--linkedin member-card-social-btn--disabled" aria-label="LinkedIn link not available">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Hover glow effect */}
      <div className="member-card-hover-glow" />
    </motion.div>
  );
}
