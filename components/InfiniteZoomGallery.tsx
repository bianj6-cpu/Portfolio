
import React, { useRef, useEffect, useState } from 'react';

interface InfiniteZoomGalleryProps {
  urls: string[];
}

const InfiniteZoomGallery: React.FC<InfiniteZoomGalleryProps> = ({ urls }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  // Physics State
  const state = useRef({
    camX: 0,
    camY: 0,
    camZoom: 1,
    targetCamX: 0,
    targetCamY: 0,
    targetZoom: 1,
    isDragging: false,
    lastMouseX: 0,
    lastMouseY: 0
  });

  // Load images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadCount = 0;
    
    urls.forEach(url => {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        loadCount++;
      };
      img.referrerPolicy = "no-referrer";
      loadedImages.push(img);
    });
    
    imagesRef.current = loadedImages;
  }, [urls]);

  // Main Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Configuration
    const WORLD_SIZE = 3000;
    const IMAGE_SCATTER = [
      { x: -800, y: -800, w: 600, h: 800 },
      { x: 0, y: -600, w: 500, h: 700 },
      { x: 800, y: -900, w: 700, h: 900 },
      { x: -900, y: 100, w: 500, h: 600 },
      { x: -200, y: 200, w: 800, h: 500 }, // Center-ish
      { x: 700, y: 100, w: 600, h: 800 },
      { x: -700, y: 900, w: 700, h: 600 },
      { x: 200, y: 800, w: 500, h: 700 },
      { x: 900, y: 900, w: 600, h: 600 },
    ];

    let animationId: number;

    const render = () => {
      // Physics Update
      const s = state.current;
      
      // Smooth Zoom
      s.camZoom += (s.targetZoom - s.camZoom) * 0.1;
      
      // Smooth Pan
      s.camX += (s.targetCamX - s.camX) * 0.1;
      s.camY += (s.targetCamY - s.camY) * 0.1;

      // Clear
      ctx.fillStyle = '#f9f9f9';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw Grid (Subtle)
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.scale(s.camZoom, s.camZoom);
      ctx.translate(-s.camX, -s.camY);

      // Draw Infinite Tiles
      // We calculate which "world tiles" are visible
      // For simplicity, we draw a 3x3 grid centered on the camera's current world sector
      const sectorX = Math.round(s.camX / WORLD_SIZE);
      const sectorY = Math.round(s.camY / WORLD_SIZE);

      for (let ox = -1; ox <= 1; ox++) {
        for (let oy = -1; oy <= 1; oy++) {
          const offsetX = (sectorX + ox) * WORLD_SIZE;
          const offsetY = (sectorY + oy) * WORLD_SIZE;
          
          // Draw Images in this sector
          imagesRef.current.forEach((img, i) => {
            const pos = IMAGE_SCATTER[i % IMAGE_SCATTER.length];
            const x = offsetX + pos.x;
            const y = offsetY + pos.y;
            const w = pos.w;
            const h = pos.h;

            // Simple visibility check
            // (Optimization: skip drawing if completely off-screen)
            
            // Smart Focus Logic
            // Calculate distance of this image center to camera center
            const imgCx = x + w/2;
            const imgCy = y + h/2;
            const dist = Math.sqrt(Math.pow(imgCx - s.camX, 2) + Math.pow(imgCy - s.camY, 2));
            
            // Fade out if far away or if zoomed out significantly
            let opacity = 1;
            if (s.camZoom < 0.5) opacity = 0.8;
            // Highlight center
            if (dist < 400) opacity = 1;
            else opacity = Math.max(0.4, 1 - dist / 2000);

            ctx.globalAlpha = opacity;
            if (img.complete) {
              ctx.drawImage(img, x, y, w, h);
            } else {
              ctx.fillStyle = '#ddd';
              ctx.fillRect(x, y, w, h);
            }
          });
        }
      }

      ctx.restore();
      animationId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationId);
  }, [urls]);

  // Event Handlers
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const s = state.current;
      
      // Zoom logic
      const zoomFactor = 0.001;
      const nextZoom = s.targetZoom * (1 - e.deltaY * zoomFactor);
      // Clamp zoom
      s.targetZoom = Math.max(0.1, Math.min(5, nextZoom));
    };

    const handleMouseDown = (e: MouseEvent) => {
      state.current.isDragging = true;
      state.current.lastMouseX = e.clientX;
      state.current.lastMouseY = e.clientY;
      container.style.cursor = 'grabbing';
    };

    const handleMouseMove = (e: MouseEvent) => {
      const s = state.current;
      if (!s.isDragging) return;
      
      const dx = e.clientX - s.lastMouseX;
      const dy = e.clientY - s.lastMouseY;
      
      s.lastMouseX = e.clientX;
      s.lastMouseY = e.clientY;

      // Pan inverse to drag
      s.targetCamX -= dx / s.camZoom;
      s.targetCamY -= dy / s.camZoom;
    };

    const handleMouseUp = () => {
      state.current.isDragging = false;
      container.style.cursor = 'grab';
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Responsive Canvas Sizing
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div ref={containerRef} className="w-full h-[90vh] bg-gray-50 relative overflow-hidden cursor-grab">
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/80 text-white px-4 py-2 rounded-full text-xs uppercase tracking-widest pointer-events-none">
        Scroll to Zoom • Drag to Pan
      </div>
    </div>
  );
};

export default InfiniteZoomGallery;