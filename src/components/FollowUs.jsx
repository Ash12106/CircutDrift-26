import React from 'react';
import { motion } from 'framer-motion';

export default function FollowUs() {
  return (
    <section id="follow" className="cyber-section follow-section" style={{ paddingTop: 24, paddingBottom: 56 }}>
      <motion.div 
        className="section-content-wrapper"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}
      >
        <h3 style={{ fontFamily: "'Oswald', sans-serif", letterSpacing: '2px', fontSize: '1.2rem', color: 'var(--cream)' }}>Do follow us on</h3>

        <div className="social-row" style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
          <a href="https://instagram.com/FORGE.NEXUS.VVCE" target="_blank" rel="noopener noreferrer" className="btn-ghost social-btn" style={{ textDecoration: 'none' }} aria-label="Follow us on Instagram">
            <img src="/logos/insta.jpeg" alt="Instagram" className="social-icon" />
          </a>

          <a href="https://chat.whatsapp.com/LUToO79YiLTKFvswzI5D9p?mode=gi_t" target="_blank" rel="noopener noreferrer" className="btn-ghost social-btn" style={{ textDecoration: 'none' }} aria-label="Join WhatsApp community">
            <img src="/logos/whattsapp.png" alt="WhatsApp" className="social-icon" />
          </a>

          <a href="https://www.linkedin.com/in/forge-nexus-vvce-b55185397?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="btn-ghost social-btn" style={{ textDecoration: 'none' }} aria-label="Connect on LinkedIn">
            <img src="/logos/linkedin.png" alt="LinkedIn" className="social-icon" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
