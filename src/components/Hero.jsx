import React, { useRef } from 'react';
import { useScroll } from 'framer-motion';
import CyberCar from './CyberCar';

export default function Hero({ scrollTo }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={containerRef} id="about" style={{ minHeight: "250vh", position: "relative" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "100px 40px 60px" }}>
        <div style={{ maxWidth: 1100, width: "100%", position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            <div className="fade-in">
              <div className="hero-tag" style={{ borderColor: "rgba(0, 243, 255, 0.4)", color: "#00f3ff", boxShadow: "0 0 10px rgba(0, 243, 255, 0.2)" }}>// QUANTUMX 2026 · NHCE · CYBER_RACE</div>
              <h1 className="hero-title">NEON<br />TRACKER<br />BOT</h1>
              <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: "1.1rem", lineHeight: 1.7, color: "rgba(232,224,208,0.7)", margin: "24px 0 36px", maxWidth: 420 }}>
                Your rig. One neon grid. Zero margin for error. Engineer an autonomous vehicle that reads light, 
                calculates at machine-speed, and dominates every glowing bend. The cyber-circuit doesn't forgive hesitation.
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <button className="btn-primary" onClick={() => scrollTo("Register")}>Initialize Run →</button>
                <button className="btn-ghost" onClick={() => scrollTo("Schedule")}>View Schedule</button>
              </div>
              <div style={{ marginTop: 48, display: "flex", gap: 40 }}>
                {[["₹30K+", "Prize Pool"], ["1 Day", "Event Duration"], ["Open", "Registration"]].map(([val, lbl]) => (
                  <div key={lbl}>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.8rem", color: "#00f3ff", textShadow: "0 0 10px rgba(0,243,255,0.5)" }}>{val}</div>
                    <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.2em", color: "rgba(232,224,208,0.4)", textTransform: "uppercase" }}>{lbl}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Right: Cyber Car visual */}
            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <div className="bot-visual-container" style={{ border: "1px solid rgba(0, 243, 255, 0.3)", background: "radial-gradient(circle at center, rgba(0, 243, 255, 0.1) 0%, transparent 70%)" }}>
                <div className="rotating-ring ring-1" style={{ borderColor: "rgba(0, 243, 255, 0.4)", boxShadow: "inset 0 0 20px rgba(0, 243, 255, 0.1)" }} />
                <div className="rotating-ring ring-2" style={{ borderColor: "rgba(255, 0, 255, 0.3)" }} />
                <div style={{ textAlign: "center", position: "relative", zIndex: 1, paddingTop: 40 }}>
                  
                  <CyberCar scrollYProgress={scrollYProgress} />
                  
                  <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.3em", color: "#00f3ff", marginTop: 24 }}>
                    SCANNING_MODE... [SCROLL DOWN]
                  </div>
                  <div className="bot-track-line" style={{ background: "linear-gradient(90deg, transparent, #00f3ff, transparent)", boxShadow: "0 0 8px #00f3ff" }} />
                </div>
                {/* Corner brackets */}
                {[["0 0","tl"],["calc(100% - 20px) 0","tr"],["0 calc(100% - 20px)","bl"],["calc(100% - 20px) calc(100% - 20px)","br"]].map(([pos, key]) => (
                  <div key={key} style={{
                    position: "absolute",
                    left: pos.split(" ")[0], top: pos.split(" ")[1],
                    width: 20, height: 20,
                    borderTop: key.includes("t") ? "2px solid #00f3ff" : "none",
                    borderBottom: key.includes("b") ? "2px solid #00f3ff" : "none",
                    borderLeft: key.includes("l") ? "2px solid #00f3ff" : "none",
                    borderRight: key.includes("r") ? "2px solid #00f3ff" : "none",
                    boxShadow: "0 0 8px rgba(0, 243, 255, 0.4)"
                  }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
