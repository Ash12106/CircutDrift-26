import React, { useRef, useEffect, useMemo } from 'react';

// Canvas-based hover glitch effect (converted from TypeScript to plain JS)
const HoverGlitch = ({
  text,
  fontFamily = "'Major Mono Display', monospace",
  fontSize = '10rem',
  fontWeight = 400,
  color = '#33ffcc',
  baseIntensity = 1,
  hoverIntensity = 15,
  letterSpacing = '0px',
  wordSpacing = '0px',
}) => {
  const canvasRef = useRef(null);
  const animationFrameId = useRef(null);
  const currentIntensity = useRef(baseIntensity);

  const font = useMemo(() => `${fontWeight} ${fontSize} ${fontFamily}`, [fontWeight, fontSize, fontFamily]);

  useEffect(() => {
    currentIntensity.current = baseIntensity;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    let isCancelled = false;

    const offscreenCanvas = document.createElement('canvas');
    const offscreenCtx = offscreenCanvas.getContext('2d', { willReadFrequently: true });
    if (!offscreenCtx) return;

    const setupAndAnimate = async () => {
      await document.fonts.ready;
      if (isCancelled) return;

      offscreenCtx.font = font;
      const metrics = offscreenCtx.measureText(text);
      const textWidth = Math.ceil(metrics.width);
      const textHeight = Math.ceil(metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent);
      
      const horizontalPadding = hoverIntensity * 4 + 80;
      const verticalPadding = 40;
      const canvasWidth = textWidth + horizontalPadding;
      const canvasHeight = textHeight + verticalPadding;

      canvas.width = offscreenCanvas.width = canvasWidth;
      canvas.height = offscreenCanvas.height = canvasHeight;

      offscreenCtx.font = font;
      offscreenCtx.fillStyle = color;
      offscreenCtx.textBaseline = 'top';
      offscreenCtx.fillText(text, horizontalPadding / 2, verticalPadding / 2);      const sourceImageData = offscreenCtx.getImageData(0, 0, canvasWidth, canvasHeight);
      const sourcePixels = sourceImageData.data;

      const renderLoop = () => {
        if (isCancelled || !ctx) return;

        const destinationImageData = ctx.createImageData(canvasWidth, canvasHeight);
        const destinationPixels = destinationImageData.data;

        for (let y = 0; y < canvasHeight; y++) {
          const rowOffset = (Math.random() - 0.5) * currentIntensity.current;
          for (let x = 0; x < canvasWidth; x++) {
            const sourceX = Math.round(x + rowOffset);
            if (sourceX >= 0 && sourceX < canvasWidth) {
              const destIndex = (y * canvasWidth + x) * 4;
              const sourceIndex = (y * canvasWidth + sourceX) * 4;

              destinationPixels[destIndex] = sourcePixels[sourceIndex];
              destinationPixels[destIndex + 1] = sourcePixels[sourceIndex + 1];
              destinationPixels[destIndex + 2] = sourcePixels[sourceIndex + 2];
              destinationPixels[destIndex + 3] = sourcePixels[sourceIndex + 3];
            }
          }
        }

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.putImageData(destinationImageData, 0, 0);
        animationFrameId.current = requestAnimationFrame(renderLoop);
      };

      renderLoop();
    };

    const handleMouseEnter = () => {
      currentIntensity.current = hoverIntensity;
    };
    const handleMouseLeave = () => {
      currentIntensity.current = baseIntensity;
    };

    const handleTouchStart = () => {
      currentIntensity.current = hoverIntensity;
    };
    const handleTouchEnd = () => {
      currentIntensity.current = baseIntensity;
    };

    canvas.addEventListener('mouseenter', handleMouseEnter);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('touchstart', handleTouchStart, { passive: true });
    canvas.addEventListener('touchend', handleTouchEnd, { passive: true });

    setupAndAnimate();

    return () => {
      isCancelled = true;
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
      canvas.removeEventListener('mouseenter', handleMouseEnter);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchend', handleTouchEnd);
    };
  }, [text, font, color, baseIntensity, hoverIntensity, letterSpacing, wordSpacing]);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
      <canvas ref={canvasRef} style={{ maxWidth: '100%', display: 'block', margin: '0 auto' }} />
    </div>
  );
};

export default function FuzzyText() {
  return (
    <div className="fuzzy-text-wrapper" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
      <HoverGlitch
        text="CIRCUIT DRIFT'26"
        fontFamily="'Major Mono Display', monospace"
        fontSize="clamp(2.2rem, 6vw, 5rem)"
        fontWeight={700}
        color="#D7D00F"
        baseIntensity={2}
        hoverIntensity={16}
        letterSpacing="-0.02em"
        wordSpacing="-0.04em"
      />
    </div>
  );
}
