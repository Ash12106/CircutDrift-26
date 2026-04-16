import React from 'react';
import { ReactLenis } from 'lenis/react';
import './styles.css';

import CyberHero from './components/CyberHero';
import About from './components/About';
import Schedule from './components/Schedule';
import Register from './components/Register';
import Rulebook from './components/Rulebook';
import FacultyCoordinators from './components/FacultyCoordinators';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FollowUs from './components/FollowUs';
import Countdown from './components/Countdown';
import ChipScroll from './components/ChipScroll';
import StudentCoordinators from './components/StudentCoordinators';
import Navbar from './components/Navbar';
import HoverGlitch from './components/HoverGlitch';
import QuoteSection from './components/QuoteSection';

export default function App() {
  // Navbar is handled by src/components/Navbar.jsx

  return (
    <ReactLenis root options={{ smoothTouch: true, lerp: 0.1, duration: 1.5 }}>
      <div className="cyber-container">
        {/* Scroll Background Canvas */}
        <ChipScroll />

        {/* Fixed Header Area - use Navbar component */}
        <Navbar />

        {/* Left sidebar removed per request */}

        {/* Scrollable Main Content overlay */}
        <div className="scroll-content" style={{ paddingTop: 0 }}>
          {/* Main Hero Component */}
          <CyberHero />

          <div style={{ paddingTop: '80px' }}>
            <About />
            <Schedule />

            {/* countdown at the end of Schedule section */}
            <div className="schedule-countdown" style={{ display: 'flex', justifyContent: 'center' }}>
              <Countdown />
            </div>
            {/* Sections following schedule */}
            <Rulebook />
            <Register />

            {/* Coordinators moved below Register as requested */}
            <StudentCoordinators />
            <FacultyCoordinators />

            <QuoteSection />
            <FAQ />
            <FollowUs />
            <Footer />
          </div>
        </div>
      </div>
    </ReactLenis>
  );
}
