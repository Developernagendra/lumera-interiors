import { useState, useRef, useEffect, MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from 'react';

interface Props {
  beforeImage: string;
  afterImage: string;
}

export default function BeforeAfterSlider({ beforeImage, afterImage }: Props) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 - 100)
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  // Keep track of container width for clipping before image precisely
  useEffect(() => {
    if (!containerRef.current) return;
    setContainerWidth(containerRef.current.getBoundingClientRect().width);

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    handleMove(e.clientX);
  };

  const startDrag = () => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('mouseup', stopDrag);
    window.addEventListener('touchend', stopDrag);
  };

  const stopDrag = () => {
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('touchmove', handleTouchMove);
    window.removeEventListener('mouseup', stopDrag);
    window.removeEventListener('touchend', stopDrag);
  };

  useEffect(() => {
    return () => stopDrag();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-80 sm:h-[450px] rounded-2xl overflow-hidden select-none border border-gold/20 cursor-ew-resize"
      onMouseDown={startDrag}
      onTouchStart={startDrag}
    >
      {/* After Image (Full width background) */}
      <img
        src={afterImage}
        alt="After Design"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <div className="absolute top-4 right-4 bg-charcoal/80 text-gold text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
        After Design
      </div>

      {/* Before Image (Width based on slider position) */}
      <div
        className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={beforeImage}
          alt="Before Design"
          className="absolute inset-0 h-full object-cover max-w-none"
          style={{ width: containerWidth || '100%' }}
        />
        <div className="absolute top-4 left-4 bg-charcoal/80 text-gold text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
          Before Design
        </div>
      </div>

      {/* Slider Divider Bar & Handle */}
      <div
        className="absolute inset-y-0 w-1 bg-gold flex items-center justify-center pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="w-10 h-10 rounded-full bg-gold text-charcoal shadow-2xl border-2 border-cream flex items-center justify-center font-bold text-lg pointer-events-auto">
          ↔
        </div>
      </div>
    </div>
  );
}
