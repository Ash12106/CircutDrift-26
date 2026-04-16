import React from 'react';

const coordinators = [
  {
    role: "PRESIDENT",
    name: "AASHISH A SHIRAHATTI",
    phone: "+91 81230 65795",
    seed: "AASHISH A SHIRAHATTI"
  },
  {
    role: "VICE-PRESIDENT",
    name: "CHANDAN GOWDA",
    phone: "+91 80731 15682",
    seed: "CHANDAN GOWDA"
  },
  {
    role: "SECRETARY",
    name: "UTHKARSH V GOWDA",
    phone: "+91 93800 33604",
    seed: "UTHKARSH V GOWDA"
  },
  {
    role: "SOCIAL MEDIA LEAD",
    name: "KUSHAL P",
    phone: "+91 80889 47140",
    seed: "KUSHAL P"
  },
  {
    role: "TREASURER (LEAD)",
    name: "VANSH N",
    phone: "+91 98980 20261",
    seed: "VANSH N"
  },
  {
    role: "TREASURER",
    name: "Amogh BV",
    phone: "+91 98980 20261",
    seed: "Amogh BV"
  }
];

export default function StudentCoordinators() {
  return (
    <section id="coordinators" className="cyber-section cyber-coordinators" style={{ minHeight: "auto", paddingBottom: "100px", paddingTop: "50px" }}>
      <div className="section-content-wrapper" style={{minHeight: "auto"}}>
        <div style={{ fontFamily: "'Share Tech Mono', monospace", color: "var(--yellow)", letterSpacing: "2px", marginBottom: "10px", position: "relative", zIndex: 10, textAlign: "center", width: "100%" }}>
          // LEADERSHIP_PROTOCOLS_ENGAGED
        </div>
        <h2 className="section-title" style={{ textAlign: "center", width: "100%", marginBottom: "60px" }}>
          STUDENT<br /><span>COORDINATORS</span>
        </h2>

        <div className="coordinators-container">
          {/* Top Row: 3 Coordinators */}
          <div className="coords-row top-row">
          {coordinators.slice(0, 3).map((coord, idx) => (
            <div key={idx} className="cyber-card coord-card">
              <div className="coord-image-wrapper">
                <img
                  src={`https://api.dicebear.com/7.x/bottts/svg?seed=${coord.seed}&backgroundColor=050608`}
                  alt={coord.name}
                  className="coord-image"
                />
              </div>
              <h4 className="coord-role">{coord.role}</h4>
              <h3 className="coord-name">{coord.name}</h3>
              <p className="coord-phone">{coord.phone}</p>
            </div>
          ))}
        </div>

        {/* Bottom Row: remaining Coordinators */}
        <div className="coords-row bottom-row">
          {coordinators.slice(3).map((coord, idx) => (
            <div key={idx} className="cyber-card coord-card">
              <div className="coord-image-wrapper">
                <img
                  src={`https://api.dicebear.com/7.x/bottts/svg?seed=${coord.seed}&backgroundColor=050608`}
                  alt={coord.name}
                  className="coord-image"
                />
              </div>
              <h4 className="coord-role">{coord.role}</h4>
              <h3 className="coord-name">{coord.name}</h3>
              <p className="coord-phone">{coord.phone}</p>
            </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}