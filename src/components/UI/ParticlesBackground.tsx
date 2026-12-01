import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const CODE_GLYPHS = ['{ }', '=>', 'C#', '.NET', 'SQL', '</>', 'async', 'LINQ'];

export const ParticlesBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const count = Math.min(Math.floor(window.innerWidth / 34), 38);
    const colors = ['#2563EB', '#06B6D4', '#60A5FA', '#8B5CF6'];

    const nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      radius: Math.random() * 1.4 + 0.6,
      color: colors[idx % colors.length],
      alpha: Math.random() * 0.35 + 0.12,
      glyph: idx % 7 === 0 ? CODE_GLYPHS[idx % CODE_GLYPHS.length] : null
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0) node.x = width;
        if (node.x > width) node.x = 0;
        if (node.y < 0) node.y = height;
        if (node.y > height) node.y = 0;

        if (node.glyph) {
          ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.fillStyle = node.color;
          ctx.globalAlpha = node.alpha * 0.65;
          ctx.fillText(node.glyph, node.x, node.y);
        } else {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
          ctx.fillStyle = node.color;
          ctx.globalAlpha = node.alpha;
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 engineering-grid opacity-30" />
      <div className="absolute -top-48 -left-36 w-[560px] h-[560px] bg-[#2563EB]/12 rounded-full blur-[150px]" />
      <div className="absolute top-1/3 -right-40 w-[480px] h-[480px] bg-[#06B6D4]/10 rounded-full blur-[150px]" />
      <div className="absolute -bottom-44 left-1/3 w-[520px] h-[520px] bg-[#8B5CF6]/8 rounded-full blur-[160px]" />
      {!prefersReducedMotion && (
        <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />
      )}
    </div>
  );
};
