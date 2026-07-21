import React, { useEffect, useRef } from 'react';

export default function CursorEffect() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    // Track mouse position
    const mouse = { x: -1000, y: -1000 };
    // Interpolated position for smooth movement
    const current = { x: -1000, y: -1000 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Configuration for the aesthetic grid and light
    const spacing = 35; // Spacing of the grid dots
    const lightRadius = 450; // How far the light spreads

    const animate = () => {
      // Smooth out the mouse movement (linear interpolation)
      current.x += (mouse.x - current.x) * 0.15;
      current.y += (mouse.y - current.y) * 0.15;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Draw a subtle glowing grid that reveals itself near the cursor
      // We only loop through the area around the cursor to save performance
      const startX = Math.floor((current.x - lightRadius) / spacing) * spacing;
      const endX = Math.floor((current.x + lightRadius) / spacing) * spacing;
      const startY = Math.floor((current.y - lightRadius) / spacing) * spacing;
      const endY = Math.floor((current.y + lightRadius) / spacing) * spacing;

      for (let x = startX; x <= endX; x += spacing) {
        for (let y = startY; y <= endY; y += spacing) {
          if (x < 0 || x > canvas.width || y < 0 || y > canvas.height) continue;

          const dx = current.x - x;
          const dy = current.y - y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < lightRadius) {
            // Calculate opacity: highest at center, fades out at lightRadius edge
            const opacity = Math.max(0, (1 - distance / lightRadius) * 0.5);
            
            ctx.beginPath();
            ctx.arc(x, y, 1.2, 0, Math.PI * 2);
            // Using a sophisticated slate/blue color that matches most aesthetic dark modes
            ctx.fillStyle = `rgba(125, 211, 252, ${opacity})`; 
            ctx.fill();
          }
        }
      }

      // 2. Draw a soft ambient spotlight gradient that follows the cursor
      const gradient = ctx.createRadialGradient(
        current.x, current.y, 0,
        current.x, current.y, lightRadius
      );
      
      // Very subtle radial glow
      gradient.addColorStop(0, 'rgba(56, 189, 248, 0.05)');
      gradient.addColorStop(0.5, 'rgba(56, 189, 248, 0.01)');
      gradient.addColorStop(1, 'rgba(56, 189, 248, 0)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
        style={{ width: '100vw', height: '100vh' }}
      />
    </div>
  );
}
