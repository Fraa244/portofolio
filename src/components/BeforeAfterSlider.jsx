import React, { useState, useRef } from 'react';

export default function BeforeAfterSlider({ beforeImg, afterImg, height = "200px" }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  
  const isDraggingRef = useRef(false);
  const animationFrameRef = useRef(null);

  const handleMove = (clientX, rect) => {
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.clientX;

    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    animationFrameRef.current = requestAnimationFrame(() => handleMove(clientX, rect));
  };

  const handleTouchMove = (e) => {
    if (!isDraggingRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (e.touches[0]) {
      const clientX = e.touches[0].clientX;
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = requestAnimationFrame(() => handleMove(clientX, rect));
    }
  };

  const startDragging = () => {
    setIsDragging(true);
    isDraggingRef.current = true;
  };

  const stopDragging = () => {
    setIsDragging(false);
    isDraggingRef.current = false;
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center group/slider">
      <div 
        className="relative w-full overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-900 select-none cursor-ew-resize min-h-[150px]"
        style={{ height: height }}
        onMouseMove={handleMouseMove}
        onMouseDown={startDragging}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        onTouchMove={handleTouchMove}
        onTouchStart={startDragging}
        onTouchEnd={stopDragging}
      >
        <img src={afterImg} alt="After" className="absolute inset-0 w-full h-full object-contain pointer-events-none" />

        <div 
          className={`absolute inset-0 w-full h-full overflow-hidden pointer-events-none ${isDragging ? '' : 'transition-[clip-path] duration-200'}`}
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img src={beforeImg} alt="Before" className="absolute inset-0 w-full h-full object-contain max-w-none w-full h-full" />
        </div>

        <div 
          className={`absolute inset-y-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] pointer-events-none ${isDragging ? '' : 'transition-[left] duration-200'}`}
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white border-2 border-purple-600 rounded-full flex items-center justify-center shadow-lg text-purple-600 font-bold text-xs">
            ↔
          </div>
        </div>
      </div>
    </div>
  );
}