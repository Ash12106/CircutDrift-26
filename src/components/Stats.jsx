import React from 'react';
import Counter from './Counter';

export default function Stats() {
  return (
    <section style={{ padding: "0 40px 80px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: "rgba(255,107,0,0.1)" }}>
        {[
          { val: 30000, suffix: "+", label: "Prize Pool (₹)" },
          { val: 500, suffix: "", label: "Registration Fee (₹)" },
          { val: 4, suffix: "", label: "Members Per Team" },
          { val: 1, suffix: " Day", label: "Non-Stop Competition" },
        ].map(({ val, suffix, label }) => (
          <div key={label} className="stat-box">
            <div className="stat-number"><Counter value={val} suffix={suffix} /></div>
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
