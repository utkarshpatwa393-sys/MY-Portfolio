import React, { useEffect, useRef, useState } from 'react';

export default function SnakeCursor({ isEnabled = true }) {
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [hoverType, setHoverType] = useState('default'); // 'button' | 'link' | 'card'
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const cursorRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100 });
  const mouseRef = useRef({ x: -100, y: -100 });
  
  // Array of trailing segment positions (12 segments for a fluid glowing snake)
  const segmentsRef = useRef(
    Array.from({ length: 12 }, () => ({ x: -100, y: -100 }))
  );

  useEffect(() => {
    // Detect touch / coarse pointer
    const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    setIsTouchDevice(isTouch);
    if (isTouch || !isEnabled) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Track interactive hover elements
    const handleMouseOver = (e) => {
      const target = e.target;
      const interactiveEl = target.closest('button, a, input, textarea, [role="button"], .interactive-hover');
      if (interactiveEl) {
        setIsHoveringInteractive(true);
        if (target.closest('button, [role="button"]')) {
          setHoverType('button');
        } else if (target.closest('a')) {
          setHoverType('link');
        } else {
          setHoverType('card');
        }
      } else {
        setIsHoveringInteractive(false);
        setHoverType('default');
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handleMouseOver);

    // Animation Loop with smooth physics interpolation
    let animationFrameId;
    const render = () => {
      // Head follows mouse with spring lerp
      posRef.current.x += (mouseRef.current.x - posRef.current.x) * 0.45;
      posRef.current.y += (mouseRef.current.y - posRef.current.y) * 0.45;

      const segments = segmentsRef.current;
      segments[0].x = posRef.current.x;
      segments[0].y = posRef.current.y;

      // Each following segment smoothly follows its predecessor
      for (let i = 1; i < segments.length; i++) {
        const prev = segments[i - 1];
        const curr = segments[i];
        const lagFactor = 0.38 - (i * 0.015); // Progressive lag
        curr.x += (prev.x - curr.x) * Math.max(lagFactor, 0.15);
        curr.y += (prev.y - curr.y) * Math.max(lagFactor, 0.15);
      }

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(0, 0, 0)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isEnabled, isVisible]);

  if (!isEnabled || isTouchDevice) return null;

  return (
    <div
      ref={cursorRef}
      className={`fixed inset-0 pointer-events-none z-[9999] transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* Snake segments rendered from tail to head */}
      {segmentsRef.current.map((seg, idx) => {
        const isHead = idx === 0;
        const ratio = (segmentsRef.current.length - idx) / segmentsRef.current.length;
        
        let size = isHead ? 14 : Math.max(4, 10 * ratio);
        if (isHoveringInteractive) {
          if (hoverType === 'button') size *= 1.4;
          if (hoverType === 'link') size *= 1.25;
          if (hoverType === 'card') size *= 1.3;
        }

        const opacity = isHead ? 1 : 0.85 * ratio;
        const blur = isHead ? 0 : idx * 0.3;

        return (
          <div
            key={idx}
            className="absolute rounded-full -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
            style={{
              left: `${seg.x}px`,
              top: `${seg.y}px`,
              width: `${size}px`,
              height: `${size}px`,
              backgroundColor: isHead ? '#ffffff' : idx < 3 ? '#ff1e27' : '#e50914',
              opacity,
              boxShadow: isHead
                ? '0 0 16px #ff1e27, 0 0 32px #e50914, 0 0 4px #ffffff'
                : `0 0 ${8 * ratio}px rgba(229, 9, 20, ${0.9 * ratio})`,
              filter: blur > 0 ? `blur(${blur}px)` : 'none',
              zIndex: 9999 - idx,
            }}
          />
        );
      })}

      {/* Dynamic aura ring when hovering links/buttons */}
      {isHoveringInteractive && (
        <div
          className="absolute rounded-full -translate-x-1/2 -translate-y-1/2 border border-red-500/80 animate-ping"
          style={{
            left: `${posRef.current.x}px`,
            top: `${posRef.current.y}px`,
            width: hoverType === 'link' ? '42px' : '48px',
            height: hoverType === 'link' ? '42px' : '48px',
            boxShadow: '0 0 15px rgba(255, 30, 39, 0.6)',
          }}
        />
      )}
    </div>
  );
}
