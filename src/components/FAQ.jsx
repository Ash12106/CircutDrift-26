import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ_ITEMS = [
  {
    q: 'How do I register for the event?',
    a: 'Click the REGISTER button in the header or scroll to the Register section and follow the form instructions.'
  },
  {
    q: 'What are the bot size limits?',
    a: 'Maximum dimensions are 25cm × 25cm × 25cm. Refer to the rulebook for full technical specifications.'
  },
  {
    q: 'Is remote control allowed?',
    a: 'No — bots must operate autonomously during runs. Remote-controlled participation is not permitted.'
  },
  {
    q: 'Where can I find the rulebook?',
    a: 'The rulebook is available via the "VIEW RULES" button on the hero section or in the Schedule/Register sections.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="cyber-section cyber-faq" style={{ paddingTop: 40 }}>
      <motion.div 
        className="section-content-wrapper"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title" style={{ textAlign: 'left' }}><span>F</span>AQ</h2>
        
        <div className="faq-list" style={{ maxWidth: 900 }}>
          {FAQ_ITEMS.map((item, i) => (
            <motion.div 
              key={i} 
              className={`faq-item ${openIndex === i ? 'open' : ''}`} 
              style={{ marginBottom: 12, borderRadius: '8px', overflow: 'hidden', background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <button className="faq-question" onClick={() => toggle(i)} style={{ width: '100%', textAlign: 'left', background: 'transparent', border: 'none', padding: '18px 20px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontWeight: 700, color: '#fff', fontSize: '1.05rem', fontFamily: "'Oswald', sans-serif", letterSpacing: "1px" }}>{item.q}</div>
                </div>
                <motion.div 
                  style={{ marginLeft: 12, color: '#00f0ff', fontWeight: 800, fontSize: "1.5rem" }}
                  animate={{ rotate: openIndex === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  +
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="faq-answer" 
                  >
                    <div style={{ color: '#00f0ff', textShadow: '0 0 5px #00f0ff', lineHeight: 1.7, padding: '0 20px 18px 20px' }}>
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}