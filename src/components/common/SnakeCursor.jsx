import React, { useEffect, useRef, useState } from 'react';

export default function SnakeCursor({ isEnabled = true }) {
  const [cursorText, setCursorText] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isSupported] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !isTouch && !prefersReducedMotion;
  });

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mousePos = useRef({ x: -200, y: -200 });
  const dotPos = useRef({ x: -200, y: -200 });
  const ringPos = useRef({ x: -200, y: -200 });

  useEffect(() => {
    if (!isEnabled || !isSupported) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    const handleMouseMove = (e) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleMouseOver = (e) => {
      const target = e.target;
      const customCursorTextEl = target.closest('[data-cursor]');
      const clickableEl = target.closest('button, a, input, textarea, [role="button"], .interactive-hover');

      if (customCursorTextEl) {
        setCursorText(customCursorTextEl.getAttribute('data-cursor') || 'VIEW');
        setIsHovering(true);
      } else if (clickableEl) {
        setCursorText('');
        setIsHovering(true);
      } else {
        setCursorText('');
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handleMouseOver);

    // Smooth 60fps / 120fps physics loop with lerp
    let animId;
    const render = () => {
      // Dot follows immediately with tight spring
      dotPos.current.x += (mousePos.current.x - dotPos.current.x) * 0.55;
      dotPos.current.y += (mousePos.current.y - dotPos.current.y) * 0.55;

      // Outer ring follows with smooth trailing damping
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.18;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animId);
    };
  }, [isEnabled, isSupported, isVisible]);

  if (!isEnabled || !isSupported) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* Precision Core Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-2 h-2 rounded-full bg-[#7C3AED] shadow-[0_0_10px_#7C3AED] pointer-events-none transition-transform duration-75 ${
          isHovering ? 'scale-0' : 'scale-100'
        }`}
        style={{ willChange: 'transform' }}
      />

      {/* Sleek Magnetic Outer Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full pointer-events-none flex items-center justify-center transition-all duration-200 border ${
          isHovering
            ? cursorText
              ? 'w-16 h-16 bg-[#7C3AED]/20 border-[#8B5CF6] shadow-[0_0_20px_rgba(124,58,237,0.4)] backdrop-blur-[2px]'
              : 'w-10 h-10 bg-[#06B6D4]/15 border-[#06B6D4] shadow-[0_0_16px_rgba(6,182,212,0.35)]'
            : 'w-7 h-7 bg-transparent border-[#7C3AED]/50'
        }`}
        style={{ willChange: 'transform' }}
      >
        {cursorText && (
          <span className="font-mono text-[9px] font-bold text-white tracking-widest uppercase">
            {cursorText}
          </span>
        )}
      </div>
    </div>
  );
}
