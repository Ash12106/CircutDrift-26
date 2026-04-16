import React, { useEffect, useRef, useState } from 'react';
import TextType from './TextType';
import { motion } from 'framer-motion';
import { useLenis } from 'lenis/react';

export default function QuoteSection() {
  const [isDone, setIsDone] = useState(false);
  const sectionRef = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!sectionRef.current) return;
    
    // We observe the section to see when it's fully into view
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry.isIntersecting && !isDone) {
        if (lenis) {
          // Snap perfectly into view then lock once centered
          lenis.scrollTo(sectionRef.current, { 
            duration: 0.01, 
            onComplete: () => {
              if (!isDone) {
                lenis.stop();
                document.body.style.overflow = 'hidden';
              }
            } 
          });
        }
      }
    }, {
      threshold: 0.6 // Trigger when 60% visible
    });

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, [lenis, isDone]);

  // When the typing finishes, unlock the scroller
  useEffect(() => {
    if (isDone && lenis) {
      // Free the scrolling
      lenis.start();
      document.body.style.overflow = '';
    }
  }, [isDone, lenis]);

  // Fail-safe cleanup
  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <section ref={sectionRef} className="cyber-section quote-section" style={{ minHeight: '100vh', width: '100vw', maxWidth: '100vw', margin: '0 calc(-50vw + 50%)', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#000', padding: '20px' }}>
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        style={{ maxWidth: '800px', textAlign: 'center' }}
      >
        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontFamily: "'Major Mono Display', monospace", color: '#fff', lineHeight: 1.5 }}>
          <TextType 
            startOnVisible={true}
            text={["Let’s flip a coin. Heads, I’m yours. Tails, you’re mine. I'm guessing you'll be joining Us...👀"]}
            typingSpeed={120}
            pauseDuration={3000}
            showCursor={true}
            cursorCharacter="_"
            deletingSpeed={50}
            loop={false}
            onSentenceComplete={() => setIsDone(true)}
          />
        </h2>
      </motion.div>
    </section>
  );
}