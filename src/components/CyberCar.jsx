import React from 'react';
import { motion, useTransform } from 'framer-motion';

export default function CyberCar({ scrollYProgress }) {
  const scannerY = useTransform(scrollYProgress, [0, 1], [150, 0]);
  const scannerOpacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  const chassisY = useTransform(scrollYProgress, [0, 1], [200, 0]);
  const chassisOpacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  const bodyY = useTransform(scrollYProgress, [0, 1], [-200, 0]);
  const bodyOpacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  const leftWheelX = useTransform(scrollYProgress, [0, 1], [-150, 0]);
  const rightWheelX = useTransform(scrollYProgress, [0, 1], [150, 0]);
  const wheelRotate = useTransform(scrollYProgress, [0, 1], [-360, 0]);
  const wheelOpacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  return (
    <div style={{ position: 'relative', width: 340, height: 160, margin: '0 auto' }}>
      {/* Sensor Array / Scanner (Moves from Front) */}
      <motion.div
        style={{
          position: 'absolute', top: 120, left: 140,
          y: scannerY,
          opacity: scannerOpacity,
          zIndex: 4,
          filter: 'drop-shadow(0 0 10px #00f3ff)'
        }}
      >
        <svg width="60" height="20" viewBox="0 0 60 20">
          <path d="M0,10 L20,0 L40,0 L60,10 L50,20 L10,20 Z" fill="rgba(0, 243, 255, 0.2)" stroke="#00f3ff" strokeWidth="2" />
          <line x1="15" y1="10" x2="45" y2="10" stroke="#fdf500" strokeWidth="3" className="scanner-line" />
        </svg>
      </motion.div>

      {/* Chassis (Moves from Bottom) */}
      <motion.div
        style={{
          position: 'absolute', top: 100, left: 20,
          y: chassisY,
          opacity: chassisOpacity,
          zIndex: 2,
          filter: 'drop-shadow(0 0 15px #ff00ff)'
        }}
      >
        <svg width="300" height="40" viewBox="0 0 300 40">
          <path d="M10,20 L40,0 L260,0 L290,20 L270,40 L30,40 Z" fill="rgba(255, 0, 255, 0.1)" stroke="#ff00ff" strokeWidth="2" />
          <path d="M40,20 L260,20" stroke="#ff00ff" strokeWidth="1" strokeDasharray="5,5" />
          <rect x="100" y="10" width="100" height="20" fill="none" stroke="#00f3ff" strokeWidth="1" />
        </svg>
      </motion.div>

      {/* Car Body (Moves from Top) */}
      <motion.div
        style={{
          position: 'absolute', top: 30, left: 50,
          y: bodyY,
          opacity: bodyOpacity,
          zIndex: 3,
          filter: 'drop-shadow(0 0 20px #00f3ff)'
        }}
      >
        <svg width="240" height="80" viewBox="0 0 240 80">
          <path d="M20,80 L60,20 L120,0 L180,20 L220,80 Z" fill="rgba(0, 243, 255, 0.1)" stroke="#00f3ff" strokeWidth="3" />
          {/* Neon Accents */}
          <path d="M70,30 L115,15 L170,30" fill="none" stroke="#fdf500" strokeWidth="2" />
          <path d="M120,10 L120,70" fill="none" stroke="#00f3ff" strokeWidth="1" strokeDasharray="4,4" />
        </svg>
      </motion.div>

      {/* Left Wheel (Moves from Left) */}
      <motion.div
        style={{
          position: 'absolute', top: 110, left: 30,
          x: leftWheelX,
          rotate: wheelRotate,
          opacity: wheelOpacity,
          zIndex: 1,
          filter: 'drop-shadow(0 0 10px #fdf500)'
        }}
      >
        <svg width="50" height="50" viewBox="0 0 50 50">
          <circle cx="25" cy="25" r="20" fill="#050505" stroke="#fdf500" strokeWidth="4" />
          <circle cx="25" cy="25" r="10" fill="none" stroke="#ff00ff" strokeWidth="2" />
          <path d="M25,5 L25,45 M5,25 L45,25" stroke="#fdf500" strokeWidth="2" />
        </svg>
      </motion.div>

      {/* Right Wheel (Moves from Right) */}
      <motion.div
        style={{
          position: 'absolute', top: 110, left: 240,
          x: rightWheelX,
          rotate: wheelRotate,
          opacity: wheelOpacity,
          zIndex: 1,
          filter: 'drop-shadow(0 0 10px #fdf500)'
        }}
      >
        <svg width="50" height="50" viewBox="0 0 50 50">
          <circle cx="25" cy="25" r="20" fill="#050505" stroke="#fdf500" strokeWidth="4" />
          <circle cx="25" cy="25" r="10" fill="none" stroke="#ff00ff" strokeWidth="2" />
          <path d="M25,5 L25,45 M5,25 L45,25" stroke="#fdf500" strokeWidth="2" />
        </svg>
      </motion.div>
    </div>
  );
}
