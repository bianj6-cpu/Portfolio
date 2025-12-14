
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface SolarTermGridProps {
  urls: string[];
}

const SolarTermGrid: React.FC<SolarTermGridProps> = ({ urls }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Check for mobile to adjust strip card width
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Constants for Strip View
  const GAP = 32; // gap-8 = 32px
  const CARD_WIDTH = isMobile ? 300 : 500;

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      
      if (e.key === 'ArrowLeft') {
        setSelectedIndex(prev => (prev !== null && prev > 0 ? prev - 1 : prev));
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex(prev => (prev !== null && prev < urls.length - 1 ? prev + 1 : prev));
      } else if (e.key === 'Escape') {
        setSelectedIndex(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, urls.length]);

  return (
    <LayoutGroup>
      <div className="w-full relative">
        
        {/* GRID VIEW */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-1 md:gap-2 px-1">
          {urls.map((url, index) => (
            <motion.div
              key={index}
              layoutId={`solar-card-${index}`}
              onClick={() => setSelectedIndex(index)}
              className="relative cursor-pointer group"
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              <motion.img
                src={url}
                alt={`Solar term ${index + 1}`}
                className="w-full h-auto rounded-lg shadow-sm block"
                layoutId={`solar-img-${index}`}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              {/* Hover overlay for grid */}
              <motion.div 
                className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" 
              />
            </motion.div>
          ))}
        </div>

        {/* STRIP VIEW (Lightbox Overlay) */}
        <AnimatePresence>
          {selectedIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center overflow-hidden"
              onClick={() => setSelectedIndex(null)} // Click background to close
            >
              {/* Controls */}
              <div className="absolute top-8 right-8 z-50">
                <button 
                  onClick={() => setSelectedIndex(null)}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Infinite Strip Container */}
              <div 
                className="absolute left-1/2 top-1/2 -translate-y-1/2 w-full h-[70vh] flex items-center"
                onClick={(e) => e.stopPropagation()} 
              >
                <motion.div 
                  className="flex items-center gap-8 absolute left-0"
                  animate={{ 
                    x: -(selectedIndex * (CARD_WIDTH + GAP) + CARD_WIDTH / 2)
                  }}
                  transition={{ type: 'spring', stiffness: 200, damping: 30 }}
                >
                  {urls.map((url, index) => {
                    const isSelected = index === selectedIndex;
                    return (
                      <motion.div
                        key={index}
                        layoutId={`solar-card-${index}`}
                        className={`relative flex-shrink-0 rounded-3xl overflow-hidden shadow-2xl origin-center transition-all duration-500 ${
                          isSelected ? 'z-10' : 'cursor-pointer hover:opacity-80'
                        }`}
                        style={{
                          width: CARD_WIDTH,
                          scale: isSelected ? 1 : 0.75,
                          opacity: 1, // Full opacity for all
                          filter: 'none' // Full color for all
                        }}
                        onClick={() => setSelectedIndex(index)}
                      >
                        <motion.img
                          src={url}
                          alt={`Solar term ${index + 1}`}
                          className="w-full h-auto block"
                          layoutId={`solar-img-${index}`}
                          referrerPolicy="no-referrer"
                        />
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>

              {/* Bottom Navigation Hints */}
              <div className="absolute bottom-12 flex gap-8 z-50">
                <button 
                  disabled={selectedIndex === 0}
                  onClick={(e) => { e.stopPropagation(); setSelectedIndex(i => i !== null ? i - 1 : null); }}
                  className="p-4 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 text-white transition-colors"
                >
                  <ChevronLeft />
                </button>
                <button 
                  disabled={selectedIndex === urls.length - 1}
                  onClick={(e) => { e.stopPropagation(); setSelectedIndex(i => i !== null ? i + 1 : null); }}
                  className="p-4 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 text-white transition-colors"
                >
                  <ChevronRight />
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
};

export default SolarTermGrid;
