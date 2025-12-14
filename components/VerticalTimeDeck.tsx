
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'framer-motion';

interface VerticalTimeDeckProps {
  urls: string[];
}

const VerticalTimeDeck: React.FC<VerticalTimeDeckProps> = ({ urls }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of this specific container relative to the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Add spring physics for "Inertia" and "Damping"
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
    restDelta: 0.001
  });

  return (
    // Height formula: 
    // We need enough scroll distance to step through all cards.
    // 80vh per card gives a comfortable pacing.
    <div 
      ref={containerRef} 
      style={{ height: `${(urls.length + 1) * 80}vh` }} 
      className="relative w-full"
    >
      {/* 
        Sticky Container 
        - top-0: FORCE to top of screen to ensure sticky works immediately
        - h-screen: Occupy full viewport
        - z-10: Ensure it sits above other content while active
      */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden z-10">
        {urls.map((url, i) => (
          <Card
            key={i}
            url={url}
            index={i}
            total={urls.length}
            progress={smoothProgress}
          />
        ))}
      </div>
    </div>
  );
};

interface CardProps {
  url: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const Card: React.FC<CardProps> = ({ url, index, total, progress }) => {
  // Map 0-1 progress to 0-(total-1) index range
  const activeIndex = useTransform(progress, [0, 1], [0, total - 1]);
  
  // Calculate relative offset:
  // 0 = Active
  // >0 = Future (waiting in stack)
  // <0 = Past (swiped away)
  const offset = useTransform(activeIndex, (v) => index - v);

  // --- TRANSFORMS ---

  // Scale: Active is 1. Future cards get smaller. Past cards stay 1.
  const scale = useTransform(offset, (v) => {
    if (v < 0) return 1; 
    return Math.max(0.85, 1 - v * 0.05); 
  });

  // Opacity: 
  // Future cards fade slightly. 
  // Past cards fade out quickly as they slide down.
  const opacity = useTransform(offset, (v) => {
    if (v < -0.5) return 0; // Faded out quickly
    if (v < 0) return 1 + (v * 2); // Fading out
    if (v > 3) return 0; // Hide deep stack
    return 1 - v * 0.15; // Dim future stack
  });

  // Y Position:
  // Future: Stacked slightly downwards
  // Active: Centered (0)
  // Past: Slides DOWN and OUT (positive Y)
  const y = useTransform(offset, (v) => {
    if (v < 0) return Math.abs(v) * 1000; // Fast slide down exit
    return v * 40; // Visual stacking offset
  });

  // Z-Index:
  // Ensure proper layering.
  const zIndex = total - index;

  return (
    <motion.div
      style={{
        scale,
        opacity,
        y,
        zIndex,
        position: 'absolute'
        // REMOVED BLUR FILTER HERE
      }}
      className="origin-center shadow-2xl rounded-sm will-change-transform"
    >
      <img
        src={url}
        alt={`Poster ${index + 1}`}
        className="w-auto h-[75vh] max-w-[90vw] object-contain drop-shadow-2xl" 
        referrerPolicy="no-referrer"
      />
    </motion.div>
  );
};

export default VerticalTimeDeck;
