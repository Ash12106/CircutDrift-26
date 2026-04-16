import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Highlighter from './Highlighter';
import SpotlightCard from './SpotlightCard';

export default function Register() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const opacityContent = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} id="register" className="cyber-section cyber-register" style={{ position: 'relative', overflow: 'hidden' }}>
      
      {/* Background element for parallax */}
      <motion.div 
        style={{
          position: 'absolute',
          top: '-20%', left: '-10%', right: '-10%', bottom: '-20%',
          backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(248, 247, 3, 0.05) 0%, transparent 50%)',
          y: yBackground,
          zIndex: 1
        }}
      />

      <motion.div 
        className="section-content-wrapper" 
        style={{ y: yContent, opacity: opacityContent, position: 'relative', zIndex: 10 }}
      >
        <motion.div 
          style={{ fontFamily: "'Share Tech Mono', monospace", color: "var(--yellow)", letterSpacing: "2px", marginBottom: "10px", position: "relative", zIndex: 10 }}
          initial={{ x: -30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          // JOIN THE RACE
        </motion.div>
        
        <motion.h2 
          className="section-title" 
          style={{ marginBottom: "60px" }}
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          REGISTER<br/><span>YOUR BOT</span>
        </motion.h2>
        
        <div className="register-layout" style={{ gap: '40px', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ flex: '1 1 400px' }}
          >
            <SpotlightCard className="h-full" spotlightColor="rgba(0, 240, 255, 0.15)">
              <h3 style={{ fontSize: '1.8rem', color: '#00f0ff', marginBottom: '20px', fontFamily: "'Major Mono Display', monospace" }}>// PROTOCOLS</h3>
              <ul className="register-list" style={{ display: 'flex', flexDirection: 'column', gap: '15px', color: '#ddd' }}>
                <li style={{ padding: '10px 15px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', borderLeft: '3px solid #00f0ff' }}>
                  <Highlighter action="highlight" color="#87CEFA">Registration fee: ₹500 per team</Highlighter>
                </li>
                <li style={{ padding: '10px 15px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', borderLeft: '3px solid #00f0ff' }}>
                  <Highlighter action="underline" color="#87CEFA">Teams of 1-4 members</Highlighter>
                </li>
                <li style={{ padding: '10px 15px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', borderLeft: '3px solid #00f0ff' }}>
                  <Highlighter action="highlight" color="#87CEFA">Bring your own bot + tools</Highlighter>
                </li>
                <li style={{ padding: '10px 15px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', borderLeft: '3px solid rgba(255,255,255,0.1)' }}>Engineers from all disciplines are welcome</li>
                <li style={{ padding: '10px 15px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', borderLeft: '3px solid rgba(255,255,255,0.1)' }}>Meals provided during the event</li>
              </ul>
            </SpotlightCard>
          </motion.div>

          <motion.div 
            style={{ flex: '1 1 350px', display: 'flex', flexDirection: 'column', gap: '30px' }}
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <SpotlightCard spotlightColor="rgba(248, 247, 3, 0.2)" className="h-full" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', border: '1px solid rgba(248, 247, 3, 0.3)' }}>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div style={{ color: '#aaa', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '10px' }}>// READY TO RACE?</div>
                <div style={{ fontSize: '5rem', fontWeight: 'bold', color: '#fff', textShadow: '0 0 20px rgba(248,247,3,0.5)', lineHeight: 1 }}>₹35K+</div>
                <div style={{ color: 'var(--yellow)', letterSpacing: '3px', fontSize: '1.2rem', marginTop: '10px', fontWeight: 'bold' }}>TOTAL PRIZE POOL</div>
              </motion.div>
            </SpotlightCard>
            
            <motion.button 
              className="btn-primary" 
              style={{ width: "100%", padding: "18px 24px", fontSize: "1.1rem", marginTop: 'auto' }} 
              onClick={() => window.open('https://forms.gle/5gu7TpFHUKetfBHMA', '_blank', 'noopener,noreferrer')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Register Now →
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
