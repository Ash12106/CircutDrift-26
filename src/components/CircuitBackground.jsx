import React from 'react';

export default function CircuitBackground() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none", background: "#050608" }}>
      {/* Dynamic Hexagon Grid Background */}
      <div className="hexagon-grid" />
      
      <svg width="100%" height="100%" viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <style>{`
            .trace { stroke: #ff6b00; stroke-width: 1.5; fill: none; opacity: 0.15; }
            .trace-glow { stroke: #ff6b00; stroke-width: 3; fill: none; opacity: 0.1; filter: drop-shadow(0 0 8px #ff6b00); }
            
            /* Enhanced pulses */
            .pulse-dot { fill: #ff6b00; filter: drop-shadow(0 0 5px #ff6b00); opacity: 0; animation: pulse-anim 3s ease-in-out infinite; }
            .pulse-dot-2 { animation-delay: 1s; fill: #ffd700; filter: drop-shadow(0 0 5px #ffd700); }
            .pulse-dot-3 { animation-delay: 2s; }
            .pulse-dot-4 { animation-delay: 0.5s; fill: #ffd700; filter: drop-shadow(0 0 5px #ffd700); }
            .pulse-dot-5 { animation-delay: 1.5s; }
            
            @keyframes pulse-anim {
              0% { opacity: 0; r: 2; }
              50% { opacity: 1; r: 7; }
              100% { opacity: 0; r: 2; }
            }
            
            /* High Speed Data Flow */
            .flow-line {
              stroke-dasharray: 10 30;
              animation: flow 3s linear infinite;
              filter: drop-shadow(0 0 10px #ff6b00);
            }
            .flow-line-alt {
              stroke-dasharray: 5 45;
              animation: flow 2s linear infinite;
              filter: drop-shadow(0 0 10px #ffd700);
            }
            .flow-line-rev { animation-direction: reverse; }
            @keyframes flow { to { stroke-dashoffset: -200; } }
            
            .grid-line { stroke: #ff6b00; stroke-width: 0.5; opacity: 0.05; }
            
            /* Glowing Orbs */
            .orbit {
              fill: none; stroke: rgba(255, 215, 0, 0.1); stroke-width: 1; stroke-dasharray: 4 12;
              animation: spin 30s linear infinite; transform-origin: center;
            }
            @keyframes spin { 100% { transform: rotate(360deg); } }
            
            .floating-particle {
               animation: float 15s infinite linear;
               fill: #ff6b00;
               opacity: 0.4;
               filter: drop-shadow(0 0 5px #ff6b00);
            }
            @keyframes float {
              0% { transform: translateY(0) translateX(0); opacity: 0; }
              10% { opacity: 0.4; }
              90% { opacity: 0.4; }
              100% { transform: translateY(-900px) translateX(200px); opacity: 0; }
            }
          `}</style>
          
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 107, 0, 0.2)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Ambient Glowing Background Areas */}
        <circle cx="20%" cy="30%" r="400" fill="url(#glow)" />
        <circle cx="80%" cy="70%" r="500" fill="url(#glow)" opacity="0.6" />

        {/* Dynamic Grid */}
        {Array.from({ length: 20 }).map((_, i) => (
          <line key={'h'+i} className="grid-line" x1="0" y1={i * 50} x2="1400" y2={i * 50} />
        ))}
        {Array.from({ length: 30 }).map((_, i) => (
          <line key={'v'+i} className="grid-line" x1={i * 50} y1="0" x2={i * 50} y2="900" />
        ))}

        {/* Major Traces */}
        <path className="trace-glow" d="M -100,150 L 350,150 L 500,300 L 900,300 L 1100,100 L 1500,100" />
        <path className="trace" d="M -100,150 L 350,150 L 500,300 L 900,300 L 1100,100 L 1500,100" />
        <path className="trace-glow" d="M -100,650 L 250,650 L 400,800 L 1000,800 L 1200,600 L 1500,600" />
        <path className="trace" d="M -100,650 L 250,650 L 400,800 L 1000,800 L 1200,600 L 1500,600" />
        <path className="trace" d="M 150,-100 L 150,200 L 300,350 L 300,700 L 150,850 L 150,1000" />
        <path className="trace" d="M 1250,-100 L 1250,400 L 1000,650 L 1000,1000" />

        {/* Flowing Data Particles along tracks */}
        <path className="trace flow-line" style={{ stroke: "#ff6b00", strokeWidth: 3, fill: "none" }}
          d="M -100,150 L 350,150 L 500,300 L 900,300 L 1100,100 L 1500,100" />
        <path className="trace flow-line-alt flow-line-rev" style={{ stroke: "#ffd700", strokeWidth: 2, fill: "none" }}
          d="M -100,650 L 250,650 L 400,800 L 1000,800 L 1200,600 L 1500,600" />
        <path className="trace flow-line" style={{ stroke: "#ff6b00", strokeWidth: 2, fill: "none" }}
          d="M 150,-100 L 150,200 L 300,350 L 300,700 L 150,850 L 150,1000" />
        <path className="trace flow-line-alt" style={{ stroke: "#ffd700", strokeWidth: 2, fill: "none" }}
          d="M 1250,-100 L 1250,400 L 1000,650 L 1000,1000" />

        {/* Intersection Nodes */}
        {[
          [350, 150], [500, 300], [900, 300], [1100, 100],
          [250, 650], [400, 800], [1000, 800], [1200, 600],
          [150, 200], [300, 350], [300, 700], [150, 850],
          [1250, 400], [1000, 650]
        ].map(([cx, cy], i) => (
          <g key={'node'+i}>
            <circle cx={cx} cy={cy} r="6" fill="#050608" stroke="#ff6b00" strokeWidth="2" />
            <circle cx={cx} cy={cy} r="2" fill="#ffd700" />
          </g>
        ))}

        {/* Pulsing Highlight Nodes */}
        <circle className="pulse-dot" cx="500" cy="300" r="2" />
        <circle className="pulse-dot pulse-dot-2" cx="1000" cy="800" r="2" />
        <circle className="pulse-dot pulse-dot-3" cx="300" cy="350" r="2" />
        <circle className="pulse-dot pulse-dot-4" cx="1100" cy="100" r="2" />
        <circle className="pulse-dot pulse-dot-5" cx="1250" cy="400" r="2" />

        {/* Decorative Orbit Rings */}
        <g style={{ transformOrigin: '250px 650px' }} className="orbit">
           <circle cx="250" cy="650" r="40" className="orbit" />
           <circle cx="250" cy="650" r="60" className="orbit" style={{ animationDirection: 'reverse', animationDuration: '20s' }} />
        </g>
        
        <g style={{ transformOrigin: '900px 300px' }} className="orbit">
           <circle cx="900" cy="300" r="50" className="orbit" style={{ animationDuration: '40s' }} />
           <circle cx="900" cy="300" r="75" className="orbit" style={{ animationDirection: 'reverse', animationDuration: '25s' }} />
        </g>

        {/* Floating Background Particles */}
        {Array.from({ length: 40 }).map((_, i) => (
          <circle 
            key={'p'+i}
            className="floating-particle" 
            cx={Math.random() * 1400} 
            cy={900 + Math.random() * 900} 
            r={Math.random() * 2 + 1} 
            style={{ 
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }} 
          />
        ))}

        {/* Cyberpunk Tech Corner Accents */}
        <path style={{ stroke: "#ff6b00", strokeWidth: 2, fill: "none", filter: "drop-shadow(0 0 4px #ff6b00)", opacity: 0.6 }} d="M30,30 L80,30 M30,30 L30,80 M30,30 L40,40" />
        <path style={{ stroke: "#ff6b00", strokeWidth: 2, fill: "none", filter: "drop-shadow(0 0 4px #ff6b00)", opacity: 0.6 }} d="M1370,30 L1320,30 M1370,30 L1370,80 M1370,30 L1360,40" />
        <path style={{ stroke: "#ff6b00", strokeWidth: 2, fill: "none", filter: "drop-shadow(0 0 4px #ff6b00)", opacity: 0.6 }} d="M30,870 L80,870 M30,870 L30,820 M30,870 L40,860" />
        <path style={{ stroke: "#ff6b00", strokeWidth: 2, fill: "none", filter: "drop-shadow(0 0 4px #ff6b00)", opacity: 0.6 }} d="M1370,870 L1320,870 M1370,870 L1370,820 M1370,870 L1360,860" />
      </svg>
    </div>
  );
}
