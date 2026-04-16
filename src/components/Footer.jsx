import React, { useEffect, useState } from 'react';

export default function Footer() {
  const sectionStyle = {
    // make footer slightly translucent so the frame background shows subtly
    background: 'linear-gradient(180deg, rgba(8,8,9,0.88), rgba(6,6,7,0.82))',
    color: '#ddd',
    padding: '36px 28px',
    fontFamily: "'Rajdhani', sans-serif",
  };

  const [visitors, setVisitors] = useState('Loading...');

  useEffect(() => {
    // Use countapi.xyz to store a global counter. We only increment once per browser
    // by tracking a localStorage flag so this approximates unique visitors per device.
    const visitedKey = 'forge-nexus-visited-vvce';
    const namespace = 'forge-nexus';
    const keyName = 'visitors';

    // Check if we have a cached value in localStorage
    const cachedVisitors = localStorage.getItem('forge-nexus-visitor-count');
    if (cachedVisitors) {
      setVisitors(cachedVisitors);
    }

    async function updateCount() {
      try {
        if (!window.fetch) {
          setVisitors('--');
          return;
        }
        
        // Set a timeout for the fetch request (5 seconds)
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);

        if (!localStorage.getItem(visitedKey)) {
          // increment and get new value
          const res = await fetch(`https://api.countapi.xyz/hit/${namespace}/${keyName}`, {
            signal: controller.signal
          });
          if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
          const data = await res.json();
          if (data && typeof data.value !== 'undefined') {
            setVisitors(data.value.toString());
            localStorage.setItem('forge-nexus-visitor-count', data.value.toString());
          }
          localStorage.setItem(visitedKey, '1');
        } else {
          // just read the current value
          const res = await fetch(`https://api.countapi.xyz/get/${namespace}/${keyName}`, {
            signal: controller.signal
          });
          if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
          const data = await res.json();
          if (data && typeof data.value !== 'undefined') {
            setVisitors(data.value.toString());
            localStorage.setItem('forge-nexus-visitor-count', data.value.toString());
          }
        }
        clearTimeout(timeoutId);
      } catch (err) {
        // If API fails, use cached value or fallback
        if (cachedVisitors) {
          setVisitors(cachedVisitors);
        } else {
          setVisitors('--');
        }
        console.warn('Visitor counter API unavailable, using fallback display', err);
      }
    }

    updateCount();
  }, []);

  const colHeading = { letterSpacing: '1.5px', color: '#bfb8a6', fontSize: '0.9rem', marginBottom: '18px' };
  const card = { display: 'flex', gap: '14px', alignItems: 'flex-start', marginBottom: '18px' };
  const iconBox = { width: 48, height: 48, borderRadius: 10, background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.03)' };

  return (
    <footer style={sectionStyle}>
  <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 40, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        {/* Left column: logo, description, socials */}
        <div style={{ flex: '1 1 260px', minWidth: 260 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
            {/* use the canonical logo path if available */}
            <img src="/logos/logo.png" alt="Forge Nexus" style={{ height: 56, width: 56, borderRadius: 6 }} />
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#e7c84a' }}>FORGE<span style={{ color: '#fff' }}>NEXUS</span></div>
              <div style={{ fontSize: 12, color: '#9e9e9e' }}>INNOVATION FORGE</div>
            </div>
          </div>

          <p style={{ color: '#9b9b9b', lineHeight: 1.8, marginBottom: 22 }}>
            Redefining the boundary between academic research and viable intellectual property at
            Vidyavardhaka College of Engineering.
          </p>

          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            {/* Instagram */}
            <a href="https://instagram.com/FORGE.NEXUS.VVCE" target="_blank" rel="noopener noreferrer" aria-label="instagram" style={{ width: 44, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)', borderRadius: 10 }}>
              <img src="/logos/insta.jpeg" alt="Instagram" style={{ width: 28, height: 28, objectFit: 'contain' }} />
            </a>

            {/* WhatsApp */}
            <a href="https://chat.whatsapp.com/LUToO79YiLTKFvswzI5D9p?mode=gi_t" target="_blank" rel="noopener noreferrer" aria-label="whatsapp" style={{ width: 44, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)', borderRadius: 10 }}>
              <img src="/logos/whattsapp.png" alt="WhatsApp" style={{ width: 28, height: 28, objectFit: 'contain' }} />
            </a>

            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/forge-nexus-vvce-b55185397?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" aria-label="linkedin" style={{ width: 44, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)', borderRadius: 10 }}>
              <img src="/logos/linkedin.png" alt="LinkedIn" style={{ width: 28, height: 28, objectFit: 'contain' }} />
            </a>
          </div>
        </div>

        {/* Middle column: HQ & contacts */}
  <div style={{ flex: '1 1 420px', minWidth: 320, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 220px' }}>
              <div style={colHeading}>CAMPUS HEADQUARTERS</div>
              <div style={card}>
                <div style={iconBox}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e7c84a" strokeWidth="1.5"><path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#fff', marginBottom: 6 }}>HQ ADDRESS</div>
                  <div style={{ color: '#9b9b9b', lineHeight: 1.6 }}>
                    Vidhyavardhaka College of Engineering,
                    <br/>P.B. No. 206, Gokulam III Stage,
                    <br/>Mysuru - 570 002, India
                  </div>
                </div>
              </div>

              <div style={card}>
                <div style={iconBox}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e7c84a" strokeWidth="1.5"><path d="M22 16.92V21a1 1 0 0 1-1.11 1A19 19 0 0 1 3 5.11 1 1 0 0 1 4 4h4.09a1 1 0 0 1 1 .75c.12.65.36 1.98.99 3.36a1 1 0 0 1-.24 1l-1.45 1.45a16 16 0 0 0 6.9 6.9l1.45-1.45a1 1 0 0 1 1-.24c1.38.63 2.71.87 3.36.99a1 1 0 0 1 .75 1V21z"/></svg>
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#fff', marginBottom: 6 }}>DIRECT LINE</div>
                  <div style={{ color: '#9b9b9b' }}>+91 0821-427-6200</div>
                </div>
              </div>
            </div>

            <div style={{ flex: '1 1 180px' }}>
              <div style={colHeading}>COMMUNICATIONS</div>
              <div style={card}>
                <div style={iconBox}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e7c84a" strokeWidth="1.5"><path d="M4 4h16v12H5l-1 3V4z"/></svg>
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#fff', marginBottom: 6 }}>COMMUNICATIONS</div>
                  <div style={{ color: '#9b9b9b' }}>FORGENEXUS@VVCE.AC.IN</div>
                </div>
              </div>

              <div style={{ ...card, marginTop: 8 }}>
                <div style={iconBox}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e7c84a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                    <path d="M2 12h20"/>
                  </svg>
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#fff', marginBottom: 6 }}>WEB ACCESS</div>
                  <div style={{ color: '#9b9b9b' }}>www.vvce.ac.in</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: VVCE Logo */}
        <div style={{ flex: '1 1 200px', minWidth: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: 20 }}>
          <div style={{ background: '#fff', borderRadius: '50%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, boxShadow: '0 8px 24px rgba(0,0,0,0.4)' }}>
            <img src="/logos/vvce.png" alt="VVCE Mysore" style={{ height: 90, width: 90, objectFit: 'contain' }} />
          </div>
          <div style={{ fontWeight: 700, color: '#e7c84a', fontSize: '1.25rem', letterSpacing: '1.5px', textAlign: 'center' }}>VVCE</div>
          <div style={{ color: '#fff', fontSize: '0.9rem', letterSpacing: '3px', marginTop: 4, textAlign: 'center' }}>MYSORE</div>
        </div>

      </div>

      {/* bottom divider and small row */}
      <div style={{ maxWidth: 1200, margin: '28px auto 0', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 220 }}>
          <div style={{ color: '#8f8f8f', fontSize: 13, letterSpacing: 2 }}>UNIQUE VISITORS:</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 20, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.03)' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" style={{ display: 'block' }}>
              <circle cx="12" cy="12" r="10" fill="#e7c84a" />
            </svg>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: 13 }}>
              {visitors === 'Loading...' ? 'Loading...' : visitors === '--' ? '--' : parseInt(visitors).toLocaleString()}
            </span>
          </div>
        </div>

        <div style={{ color: '#8f8f8f', fontSize: 13, textAlign: 'right', minWidth: 220 }}>© 2026 VIDHYAVARDHAKA COLLEGE OF ENGINEERING. ALL RIGHTS RESERVED.</div>
      </div>
    </footer>
  );
}
