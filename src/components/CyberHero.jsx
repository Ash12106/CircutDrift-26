import React from 'react';
import { motion } from 'framer-motion';
import PixelCard from './PixelCard';
import HoverGlitch from './HoverGlitch';

export default function CyberHero({ onOpenRulebook }) {
  return (
    <section className="cyber-section cyber-hero" style={{ padding: 0 }}>
      {/* Background large text tied to this section */}
    
      <motion.div 
        className="main-center-content"
        style={{ width: '100vw', maxWidth: '100%', height: '100vh' }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
      >
        <PixelCard variant="blue" className="hero-pixel-card">
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 10, padding: '20px' }}>
            
            <motion.div 
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', marginBottom: '20px', zIndex: 20 }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
            >
            </motion.div>
            <div style={{ width: '100%', maxWidth: 1200, display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
              <HoverGlitch />
            </div>

            <motion.h1 
              className="glitch-text" 
              data-text="MANUAL IS NOT ENOUGH"
              initial={{ scale: 0.9, filter: 'blur(10px)' }}
              animate={{ scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.8 }}
            >
              <span>MANUAL IS</span> <span className="outline-text">NOT</span> <span>ENOUGH</span>
              <div className="cyber-glitch-line"></div>
            </motion.h1>
          </div>
        </PixelCard>
      </motion.div>
    </section>
  );
}