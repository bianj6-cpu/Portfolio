
import React, { useRef } from 'react';

interface HorizontalStripGalleryProps {
  urls: string[];
}

const HorizontalStripGallery: React.FC<HorizontalStripGalleryProps> = ({ urls }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div 
      ref={containerRef}
      className="w-full overflow-x-auto pb-8 hide-scrollbar cursor-grab active:cursor-grabbing"
      // Simple mouse drag to scroll implementation for desktop convenience
      onMouseDown={(e) => {
        const slider = containerRef.current;
        if(!slider) return;
        let startX = e.pageX - slider.offsetLeft;
        let scrollLeft = slider.scrollLeft;
        
        const onMouseMove = (e: MouseEvent) => {
          e.preventDefault();
          const x = e.pageX - slider.offsetLeft;
          const walk = (x - startX) * 2; // scroll-fast multiplier
          slider.scrollLeft = scrollLeft - walk;
        };
        
        const onMouseUp = () => {
          window.removeEventListener('mousemove', onMouseMove);
          window.removeEventListener('mouseup', onMouseUp);
        };
        
        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseup', onMouseUp);
      }}
    >
      <div className="flex gap-4 md:gap-8 px-1 md:px-2 w-max">
        {urls.map((url, index) => (
          <img 
            key={index}
            src={url}
            alt={`Gallery item ${index}`}
            className="h-[50vh] md:h-[80vh] w-auto max-w-[80vw] object-contain rounded-sm shadow-md select-none block"
            referrerPolicy="no-referrer"
            draggable={false}
          />
        ))}
      </div>
    </div>
  );
};

export default HorizontalStripGallery;
