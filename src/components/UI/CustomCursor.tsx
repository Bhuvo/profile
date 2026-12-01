import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const CustomCursor: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      setIsVisible((prev) => (prev ? prev : true));

      const target = e.target as HTMLElement | null;
      const clickable = Boolean(
        target?.closest('button, a, input, textarea, select, [role="button"]')
      );
      setIsPointer(clickable);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    let frameId = 0;
    const tick = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.18;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(frameId);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || !isVisible) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-50 rounded-full transition-[width,height,background-color] duration-150"
        style={{
          width: isPointer ? '10px' : '7px',
          height: isPointer ? '10px' : '7px',
          backgroundColor: isPointer ? '#06B6D4' : '#60A5FA',
          boxShadow: isPointer ? '0 0 14px rgba(6, 182, 212, 0.8)' : '0 0 10px rgba(37, 99, 235, 0.7)'
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-50 rounded-full transition-[width,height,border-color,background-color] duration-200"
        style={{
          width: isPointer ? '40px' : '28px',
          height: isPointer ? '40px' : '28px',
          border: `1.5px solid ${isPointer ? 'rgba(6, 182, 212, 0.65)' : 'rgba(96, 165, 250, 0.4)'}`,
          backgroundColor: isPointer ? 'rgba(6, 182, 212, 0.08)' : 'rgba(37, 99, 235, 0.03)'
        }}
      />
    </>
  );
};
