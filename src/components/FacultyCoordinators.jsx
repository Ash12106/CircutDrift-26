import React from 'react';

const faculty = [
  { role: 'FACULTY COORDINATOR', name: 'DR. R. KUMAR', contact: '+91 98765 43210', seed: 'R_KUMAR' },
  { role: 'FACULTY COORDINATOR', name: 'DR. S. MEHTA', contact: '+91 91234 56780', seed: 'S_MEHTA' },
  { role: 'FACULTY COORDINATOR', name: 'DR. L. IYER', contact: '+91 99887 66554', seed: 'L_IYER' },
  { role: 'FACULTY COORDINATOR', name: 'DR. P. SHETTY', contact: '+91 99001 22334', seed: 'P_SHETTY' }
];

export default function FacultyCoordinators() {
  return (
    <section id="faculty" className="cyber-section cyber-faculty" style={{ minHeight: 'auto', paddingBottom: '80px', paddingTop: '50px' }}>
      <div className="section-content-wrapper" style={{ minHeight: 'auto' }}>
        <div style={{ fontFamily: "'Share Tech Mono', monospace", color: 'var(--yellow)', letterSpacing: '2px', marginBottom: '10px', textAlign: 'center' }}>// ACADEMIC_OVERSIGHT</div>
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '40px' }}>FACULTY<br/><span>COORDINATORS</span></h2>

        <div className="coordinators-container">
          <div className="coords-row top-row">
            {faculty.map((f, idx) => (
              <div key={idx} className="cyber-card coord-card">
                <div className="coord-image-wrapper">
                  <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${f.seed}&backgroundColor=050608`} alt={f.name} className="coord-image" />
                </div>
                <h4 className="coord-role">{f.role}</h4>
                <h3 className="coord-name">{f.name}</h3>
                <p className="coord-phone">{f.contact}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
