import React, { useEffect, useRef } from 'react';

export default function LivingBackground({ mouseX = 0, mouseY = 0 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particles Configuration (Embers & supernatural floating dust)
    const particleCount = window.innerWidth < 768 ? 35 : 75;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.5 + 0.6,
      speedY: Math.random() * 0.6 + 0.2, // Drift upward
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.7 + 0.2,
      baseOpacity: Math.random() * 0.7 + 0.2,
      flickerSpeed: Math.random() * 0.03 + 0.01,
      flickerOffset: Math.random() * Math.PI * 2,
      color: Math.random() > 0.3 ? '#ff1e27' : Math.random() > 0.5 ? '#e50914' : '#ffffff',
    }));

    // Fog simulation circles (Soft rolling procedural clouds)
    const fogCount = 6;
    const fogBlobs = Array.from({ length: fogCount }, (_, i) => ({
      x: (i / fogCount) * width + Math.random() * 200,
      y: height * 0.4 + Math.random() * height * 0.5,
      radius: Math.random() * 300 + 250,
      speedX: (Math.random() - 0.5) * 0.25,
      speedY: (Math.random() - 0.5) * 0.15,
      opacity: Math.random() * 0.04 + 0.02,
    }));

    let time = 0;
    let mouse = { x: width / 2, y: height / 2 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let isDocumentVisible = true;
    const handleVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const render = () => {
      if (!isDocumentVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Layer 1: Dark Obsidian base
      ctx.fillStyle = '#030305';
      ctx.fillRect(0, 0, width, height);

      // Layer 2: Blood-red radial ambient glows
      const grad1 = ctx.createRadialGradient(
        width * 0.25, height * 0.2, 50,
        width * 0.25, height * 0.2, width * 0.7
      );
      grad1.addColorStop(0, 'rgba(138, 3, 3, 0.22)');
      grad1.addColorStop(0.6, 'rgba(69, 10, 10, 0.08)');
      grad1.addColorStop(1, 'rgba(3, 3, 5, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const grad2 = ctx.createRadialGradient(
        width * 0.8, height * 0.8, 80,
        width * 0.8, height * 0.8, width * 0.65
      );
      grad2.addColorStop(0, 'rgba(229, 9, 20, 0.15)');
      grad2.addColorStop(0.7, 'rgba(15, 12, 19, 0.05)');
      grad2.addColorStop(1, 'rgba(3, 3, 5, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Layer 3: Rolling Fog Blobs
      fogBlobs.forEach((fog) => {
        fog.x += fog.speedX;
        fog.y += fog.speedY;

        if (fog.x < -fog.radius) fog.x = width + fog.radius;
        if (fog.x > width + fog.radius) fog.x = -fog.radius;
        if (fog.y < height * 0.2) fog.speedY = Math.abs(fog.speedY);
        if (fog.y > height * 0.9) fog.speedY = -Math.abs(fog.speedY);

        const fogGrad = ctx.createRadialGradient(
          fog.x, fog.y, 0,
          fog.x, fog.y, fog.radius
        );
        fogGrad.addColorStop(0, `rgba(180, 20, 20, ${fog.opacity})`);
        fogGrad.addColorStop(0.5, `rgba(80, 5, 10, ${fog.opacity * 0.5})`);
        fogGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = fogGrad;
        ctx.beginPath();
        ctx.arc(fog.x, fog.y, fog.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Layer 4: Mouse Torchlight Glow
      const torchGrad = ctx.createRadialGradient(
        mouse.x, mouse.y, 0,
        mouse.x, mouse.y, 380
      );
      torchGrad.addColorStop(0, 'rgba(255, 30, 39, 0.08)');
      torchGrad.addColorStop(0.4, 'rgba(229, 9, 20, 0.03)');
      torchGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = torchGrad;
      ctx.fillRect(0, 0, width, height);

      // Layer 5: Floating Supernatural Embers
      particles.forEach((p) => {
        p.y -= p.speedY;
        p.x += p.speedX + Math.sin(time + p.flickerOffset) * 0.35;

        // Interaction with mouse position (slight push away)
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const force = (120 - dist) / 120;
          p.x += (dx / dist) * force * 2;
          p.y += (dy / dist) * force * 2;
        }

        // Reset if off top or sides
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        // Dynamic flicker
        const flicker = Math.sin(time * 3 + p.flickerOffset) * 0.3;
        const currentOpacity = Math.max(0.1, Math.min(1, p.baseOpacity + flicker));

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = currentOpacity;
        ctx.shadowBlur = p.size > 1.8 ? 8 : 4;
        ctx.shadowColor = '#ff1e27';
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
      
      {/* Cyberpunk Rune Grid Overlay */}
      <div className="absolute inset-0 bg-cyber-grid opacity-30 pointer-events-none" />
      
      {/* Subtle Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(3,3,5,0.85)_100%)] pointer-events-none" />
    </div>
  );
}
