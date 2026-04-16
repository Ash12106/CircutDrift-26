import React from 'react';
import { motion } from 'framer-motion';

export default function Schedule() {
  const events = [
    { time: "08:00 – 08:30", title: "Mandatory Registration & Check-in", desc: "Teams arrive, register and verify details." },
    { time: "08:30 – 09:00", title: "Inauguration Ceremony", desc: "Official kick-off and welcoming remarks." },
    { time: "09:00 – 09:45", title: "Track Calibration & Bot Tuning", desc: "Time for final bot adjustments on the track." },
    { time: "10:00 – 12:30", title: "Round 1 — Qualification", desc: "Initial ranking and qualification phase." },
    { time: "12:30 – 13:30", title: "Lunch Break", desc: "Recharge with meals provided on-premises." },
    { time: "13:30 – 15:30", title: "Round 2 — Elimination", desc: "Knockout stage for the advancing bots." },
    { time: "16:00 – 17:00", title: "Round 3 — Grand Finale", desc: "The ultimate 1 vs 1 championship race." },
    { time: "17:30", title: "Prize Distribution & Event Closing", desc: "Winners crowned and event concludes." },
  ];

  return (
    <section id="schedule" className="cyber-section cyber-schedule" style={{minHeight: "auto", paddingTop: "50px"}}>
      <div className="section-content-wrapper" style={{minHeight: "auto"}}>
        <div style={{fontFamily:"'Share Tech Mono', monospace", color:"var(--yellow)", letterSpacing:"2px", marginBottom:"10px", position:"relative", zIndex:10}}>// EVENT TIMELINE</div>
        <h2 className="section-title" style={{marginBottom: "60px"}}>RACE DAY<br/><span>SCHEDULE</span></h2>
        
        <div className="timeline-container">
          {events.map((ev, i) => (
            <motion.div 
              key={i} 
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="time-label">{ev.time}</div>
              <h3 className="event-title">{ev.title}</h3>
              <p className="event-desc">{ev.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
