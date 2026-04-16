import React, { useEffect, useState, useMemo } from 'react';

// Enhanced Countdown to May 10, 2026 23:59:59 (local timezone)
export default function Countdown() {
  const target = useMemo(() => new Date(2026, 4, 10, 23, 59, 59), []);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const remaining = Math.max(0, target.getTime() - now);
  const totalDuration = Math.max(1, target.getTime() - new Date().getTime());
  const progress = 1 - remaining / totalDuration; // 0..1

  const secTotal = Math.floor(remaining / 1000);
  const days = Math.floor(secTotal / 86400);
  const hours = Math.floor((secTotal % 86400) / 3600);
  const minutes = Math.floor((secTotal % 3600) / 60);
  const seconds = secTotal % 60;

  const pad = (n) => String(n).padStart(2, '0');
  const closed = remaining === 0;

  // urgency states
  const hoursLeft = Math.floor(remaining / (1000 * 60 * 60));
  const urgent = !closed && hoursLeft <= 48; // highlight in last 48 hours

  return (
    <div className="countdown-wrap" aria-live="polite" aria-atomic="true">
      {closed ? (
        <div className="countdown-badge closed">REGISTRATIONS CLOSED</div>
      ) : (
        <div className={`countdown-badge ${urgent ? 'urgent' : ''}`}> 
          <div className="cd-top">
            <div className="cd-label">REGISTRATION CLOSES IN</div>
            <div className="cd-cta">
            </div>
          </div>

          <div className="cd-timer-wrap">
            <div className="cd-timer">
              <div className="cd-part"><strong>{days}</strong><small>d</small></div>
              <div className="cd-sep">:</div>
              <div className="cd-part"><strong>{pad(hours)}</strong><small>h</small></div>
              <div className="cd-sep">:</div>
              <div className="cd-part"><strong>{pad(minutes)}</strong><small>m</small></div>
              <div className="cd-sep">:</div>
              <div className="cd-part"><strong>{pad(seconds)}</strong><small>s</small></div>
            </div>

            <div className="cd-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
              <div className="cd-progress-fill" style={{ transform: `scaleX(${Math.max(0.01, progress)})` }}></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
