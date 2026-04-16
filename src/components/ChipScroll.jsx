import React, { useRef, useEffect, useState } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';

const FRAME_COUNT = 120;
const pad = (n) => n.toString().padStart(3, '0');

export default function ChipScroll({ scrollContainerRef }) {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Load images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages = new Array(FRAME_COUNT);
    
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/frames/ezgif-frame-${pad(i)}.jpg`;
      img.onload = () => {
        loadedImages[i - 1] = img;
        loadedCount++;
        setLoadingProgress(loadedCount);
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
          setLoaded(true);
        }
      };
      img.onerror = () => {
        console.error(`Failed to load frame ${i}`);
        // Fallback to previous frame to prevent skipping blanks
        loadedImages[i - 1] = i > 1 ? loadedImages[i - 2] : new Image();
        loadedCount++;
        setLoadingProgress(loadedCount);
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
          setLoaded(true);
        }
      };
    }
  }, []);

  const { scrollYProgress } = useScroll();

  const renderFrame = (index) => {
    if (!canvasRef.current || images.length === 0) return;
    const ctx = canvasRef.current.getContext('2d');
    const img = images[index];
    if (!img) return;

    const canvas = canvasRef.current;
    
    // Scale image to COVER canvas seamlessly
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;
    
    // Fill pure dark background
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.drawImage(img, 0, 0, img.width, img.height,
       centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
  };

  // Draw exactly the current frame mapped from scroll ticks
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!loaded) return;
    const frameIndex = Math.min(
      FRAME_COUNT - 1,
      Math.floor(latest * FRAME_COUNT)
    );
    renderFrame(frameIndex);
  });

  // Handle high-performance resize mapping
  useEffect(() => {
    if (!loaded || !canvasRef.current) return;
    
    const handleResize = () => {
      canvasRef.current.width = window.innerWidth;
      canvasRef.current.height = window.innerHeight;
      
      const currentProgress = scrollYProgress.get();
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(currentProgress * FRAME_COUNT)
      );
      renderFrame(frameIndex);
    };
    
    handleResize(); // trigger initial layout draw
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [loaded, images, scrollYProgress]);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, backgroundColor: '#050505' }}>
      {!loaded && (
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: '#00f0ff', fontFamily: "'Share Tech Mono', monospace" }}>
          [ INITIALIZING NEURAL CORE: {loadingProgress}/{FRAME_COUNT} ]
        </div>
      )}
      <canvas 
        ref={canvasRef} 
        style={{ width: '100%', height: '100%', opacity: loaded ? 0.8 : 0, transition: 'opacity 1s ease-in' }} 
      />
      {/* Blend overlay to hide edges of frame images */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, transparent 30%, #050608 90%)' }}></div>
    </div>
  );
}
