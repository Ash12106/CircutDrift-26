const fs = require('fs');

const path = 'src/components/CyberHero.jsx';
let content = fs.readFileSync(path, 'utf8');

const oldStr = `            <motion.div 
              className="button-group"
              style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '40px' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 1.5, staggerChildren: 0.2 }}
            >
              <motion.div whileHover={{ scale: 1.05, filter: "drop-shadow(0 0 15px rgba(0, 240, 255, 0.8))" }} whileTap={{ scale: 0.95 }}>
                <button 
                  className="btn-angled btn-solid" 
                  style={{ padding: '15px 40px', fontSize: '1.2rem', fontWeight: 'bold', background: 'linear-gradient(45deg, #00f0ff, #0050ff)', color: '#fff', border: 'none', boxShadow: '0 0 20px rgba(0,240,255,0.4)', textShadow: '0 0 5px rgba(255,255,255,0.8)' }}
                  onClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <span>[ REGISTER NOW ]</span>
                </button>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05, filter: "drop-shadow(0 0 10px rgba(255, 0, 255, 0.5))" }} whileTap={{ scale: 0.95 }}>
                <a 
                  className="btn-angled btn-ghost" 
                  href="https://instagram.com/FORGE.NEXUS.VVCE" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ display: 'inline-block', padding: '15px 30px', fontSize: '1.1rem', border: '1px solid rgba(255, 0, 255, 0.5)', color: '#fff', background: 'rgba(255, 0, 255, 0.05)' }}
                  aria-label="Follow us on Instagram"
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <svg xmlns="http://www.svgrepo.com/svg/506503/instagram" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                    INSTAGRAM
                  </span>
                </a>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05, filter: "drop-shadow(0 0 10px rgba(138, 43, 226, 0.5))" }} whileTap={{ scale: 0.95 }}>
                <a 
                  className="btn-angled btn-ghost" 
                  href="https://discord.gg/your-invite" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ display: 'inline-block', padding: '15px 30px', fontSize: '1.1rem', border: '1px solid rgba(138, 43, 226, 0.5)', color: '#fff', background: 'rgba(138, 43, 226, 0.05)' }}
                  aria-label="Join our community"
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2-2z"></path>
                    </svg>
                    DISCORD
                  </span>
                </a>
              </motion.div>
            </motion.div>`;

const newStr = `            <style>
              {\`
                .cyber-action-btn {
                  position: relative;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  gap: 15px;
                  background: transparent;
                  border: 1px solid rgba(215, 208, 15, 0.4);
                  border-radius: 8px;
                  padding: 16px 40px;
                  font-family: 'Share Tech Mono', monospace;
                  color: #D7D00F;
                  font-size: 1.4rem;
                  font-weight: bold;
                  text-transform: uppercase;
                  letter-spacing: 4px;
                  cursor: pointer;
                  transition: all 0.3s ease;
                  text-decoration: none;
                  box-shadow: inset 0 0 10px rgba(215, 208, 15, 0);
                  box-sizing: border-box;
                  min-width: 320px;
                }
                
                .cyber-action-btn:hover {
                  background: rgba(215, 208, 15, 0.1);
                  box-shadow: inset 0 0 20px rgba(215, 208, 15, 0.2), 0 0 20px rgba(215, 208, 15, 0.2);
                  border-color: rgba(215, 208, 15, 0.8);
                  text-shadow: 0 0 8px rgba(215, 208, 15, 0.8);
                }

                .cyber-action-btn::before, .cyber-action-btn::after {
                  content: '';
                  position: absolute;
                  width: 15px;
                  height: 15px;
                  border: 2px solid #D7D00F;
                  transition: all 0.3s ease;
                  opacity: 0.8;
                }

                .cyber-action-btn::before {
                  top: 8px;
                  left: 8px;
                  border-right: none;
                  border-bottom: none;
                }

                .cyber-action-btn::after {
                  bottom: 8px;
                  right: 8px;
                  border-left: none;
                  border-top: none;
                }
                
                .cyber-action-btn .corner-tr {
                  position: absolute;
                  top: 8px;
                  right: 8px;
                  width: 15px;
                  height: 15px;
                  border-top: 2px solid #D7D00F;
                  border-right: 2px solid #D7D00F;
                  opacity: 0.8;
                }
                
                .cyber-action-btn .corner-bl {
                  position: absolute;
                  bottom: 8px;
                  left: 8px;
                  width: 15px;
                  height: 15px;
                  border-bottom: 2px solid #D7D00F;
                  border-left: 2px solid #D7D00F;
                  opacity: 0.8;
                }

                .btn-label-top {
                  position: absolute;
                  top: -10px;
                  left: 30px;
                  background: #050608;
                  padding: 0 10px;
                  font-size: 0.70rem;
                  letter-spacing: 2px;
                  font-weight: 300;
                  color: #D7D00F;
                  font-style: italic;
                  z-index: 2;
                }
                
                .btn-label-top::before, .btn-label-top::after {
                   content: '';
                   position: absolute;
                   top: 50%;
                   width: 30px;
                   height: 1px;
                   background: rgba(215, 208, 15, 0.4);
                }
                
                .btn-label-top::before {
                   right: 100%;
                }
                
                .btn-label-top::after {
                   left: 100%;
                   width: 80px;
                }

                .btn-inner-text {
                  font-style: italic;
                  transform: skewX(-10deg);
                }
                
                .btn-glow-line {
                  position: absolute;
                  bottom: 12px;
                  left: 20%;
                  width: 60%;
                  height: 1px;
                  background: radial-gradient(circle, rgba(215, 208, 15, 0.5) 0%, transparent 100%);
                  box-shadow: 0 0 10px rgba(215, 208, 15, 0.8);
                }
              \`}
            </style>

            <motion.div 
              className="button-group"
              style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '60px' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 1.5, staggerChildren: 0.2 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <a 
                  className="cyber-action-btn" 
                  href="#register"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <div className="corner-tr"></div>
                  <div className="corner-bl"></div>
                  <div className="btn-label-top">S E C U R E _ A C C E S S : : L N _ 7</div>
                  <span className="btn-inner-text">J O I N &nbsp;&nbsp; N E X U S &nbsp;&nbsp; N O W</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D7D00F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'skewX(-10deg)' }}>
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                  </svg>
                  <div className="btn-glow-line"></div>
                </a>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <a 
                  className="cyber-action-btn" 
                  href="https://instagram.com/FORGE.NEXUS.VVCE" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                >
                  <div className="corner-tr"></div>
                  <div className="corner-bl"></div>
                  <div className="btn-label-top">S E C U R E _ A C C E S S : : L N _ 7</div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="#D7D00F" stroke="none" style={{ transform: 'skewX(-10deg)' }}>
                     <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                  </svg>
                  <span className="btn-inner-text" style={{ marginLeft: '10px' }}>C O M M U N I T Y</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D7D00F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'skewX(-10deg)' }}>
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                  </svg>
                  <div className="btn-glow-line"></div>
                </a>
              </motion.div>
            </motion.div>`;

if (content.includes(oldStr)) {
  content = content.replace(oldStr, newStr);
  fs.writeFileSync(path, content, 'utf8');
  console.log('Success');
} else {
  console.log('Failed to match');
}
