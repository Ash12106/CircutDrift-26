import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Highlighter from './Highlighter';

export default function About() {
  const rules = [
    { title: "Bot Dimensions", icon: "⚙️", desc: "Max footprint 25cm × 25cm × 25cm. Must handle sharp inclines." },
    { title: "Power Supply", icon: "🔋", desc: "Onboard batteries only (Max 12V). No external wiring/tethering." },
    { title: "No Remote Control", icon: "📡", desc: "Fully autonomous required. No Bluetooth or WiFi communication." },
    { title: "Scoring System", icon: "🏁", desc: "Base time - bonus (clean clear of checkpoints) + penalty (off-track resets)." },
    { title: "Repairs", icon: "🔧", desc: "Permitted only in the pit zone during the 5-minute break between rounds." },
    { title: "Team Size", icon: "👥", desc: "Maximum of 4 members per team. All members must be currently enrolled." },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  return (
    <section id="about" className="cyber-section cyber-about">
      <motion.div 
        className="section-content-wrapper"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <motion.div 
          className="section-label" 
          style={{fontFamily:"'Share Tech Mono', monospace", color:"var(--yellow)", letterSpacing:"2px", marginBottom:"10px"}}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          // ABOUT THE EVENT
        </motion.div>
        
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          BUILT TO <br/><span>RACE.</span>
        </motion.h2>
        
        <motion.p 
          className="cyber-p"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <Highlighter action="underline" color="#e7c84a">Circuit Drift</Highlighter> is the ultimate <Highlighter action="highlight" color="#00f0ff">autonomous</Highlighter> robotics competition where engineering meets high-speed execution. Teams must design, build, and deploy a self-reliant line-follower <Highlighter action="highlight" color="#00f0ff">robot capable of navigating a complex track.</Highlighter>              
        </motion.p>
        
        <motion.p 
          className="cyber-p"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          This event tests precision, optimal pathfinding, and raw mechanical engineering. <Highlighter action="underline" color="#e7c84a">Engineers from all disciplines are welcome</Highlighter> to prove their bots on the track.                               
        </motion.p>

        <motion.div 
          className="rules-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {rules.map((rule, i) => (
            <motion.div key={i} className="cyber-card" variants={itemVariants}>
              <div className="card-icon">{rule.icon}</div>
              <h3 className="card-title">{rule.title}</h3>
              <p className="card-desc">{rule.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
