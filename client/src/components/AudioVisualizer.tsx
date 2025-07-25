import { useEffect, useRef } from 'react';

interface AudioVisualizerProps {
  isEnabled: boolean;
  className?: string;
}

export function AudioVisualizer({ isEnabled, className = '' }: AudioVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (isEnabled) {
        const time = Date.now() * 0.001;
        
        // Draw floating cultural patterns
        for (let i = 0; i < 5; i++) {
          const x = (canvas.width / 6) * (i + 1);
          const y = canvas.height / 2 + Math.sin(time + i) * 50;
          const radius = 20 + Math.sin(time * 2 + i) * 10;
          
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          
          const alpha = 0.1 + Math.sin(time + i) * 0.05;
          const hue = (time * 20 + i * 72) % 360;
          ctx.fillStyle = `hsla(${hue}, 70%, 60%, ${alpha})`;
          ctx.fill();
        }

        // Draw connecting lines
        ctx.strokeStyle = 'rgba(99, 102, 241, 0.1)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const x1 = (canvas.width / 6) * (i + 1);
          const y1 = canvas.height / 2 + Math.sin(time + i) * 50;
          const x2 = (canvas.width / 6) * (i + 2);
          const y2 = canvas.height / 2 + Math.sin(time + i + 1) * 50;
          
          if (i === 0) ctx.moveTo(x1, y1);
          else ctx.lineTo(x1, y1);
        }
        ctx.stroke();

        // Draw background particles
        for (let i = 0; i < 20; i++) {
          const x = (canvas.width * ((i * 47) % 100)) / 100;
          const y = (canvas.height * ((i * 73) % 100)) / 100;
          const size = 1 + Math.sin(time + i) * 0.5;
          
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(245, 158, 11, ${0.05 + Math.sin(time + i) * 0.02})`;
          ctx.fill();
        }
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isEnabled]);

  return (
    <canvas
      ref={canvasRef}
      id="visualizer"
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ zIndex: 1 }}
    />
  );
}
