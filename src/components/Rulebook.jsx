import React from 'react';

export default function Rulebook() {
  const pdfPath = '/CircuitDrift26_Rulebook_v3.pdf';

  return (
    <section id="rulebook" className="cyber-section cyber-rulebook" style={{ paddingTop: 40 }}>
      <div className="section-content-wrapper">
        <h2 className="section-title" style={{ textAlign: 'left' }}><span>R</span>ULEBOOK</h2>

        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 480px', minWidth: 280 }}>
            <p style={{ color: '#9b9b9b', lineHeight: 1.8 }}>
              Download or view the official Circuit Drift rulebook. It contains technical specifications, competition rules, scoring details and safety guidelines. Please read it carefully before preparing your robot.
            </p>

            <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
              <a href={pdfPath} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ textDecoration: 'none' }}>View Rulebook</a>
              <a href={pdfPath} download className="btn-ghost" style={{ textDecoration: 'none' }}>Download PDF</a>
            </div>
          </div>

          {/* preview removed per request; keep layout balanced */}
          <div style={{ flex: '1 1 420px', minWidth: 260 }} />
        </div>
      </div>
    </section>
  );
}
