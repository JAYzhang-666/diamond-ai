import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  delay: number;
  drift: number;
}

export default function DiamondParticles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const particles: Particle[] = [];
    const count = 20;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 2 + Math.random() * 4,
        opacity: 0.03 + Math.random() * 0.06,
        speed: 20 + Math.random() * 40,
        delay: Math.random() * 5,
        drift: (Math.random() - 0.5) * 30,
      });
    }

    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = '';
    particles.forEach((p) => {
      const el = document.createElement('div');
      el.className = 'absolute';
      el.style.cssText = `
        left: ${p.x}%;
        top: ${p.y}%;
        width: ${p.size}px;
        height: ${p.size}px;
        background: #D4AF37;
        opacity: ${p.opacity};
        transform: rotate(45deg);
        animation: diamond-float ${p.speed}s ${p.delay}s infinite ease-in-out;
        --drift: ${p.drift}px;
      `;
      container.appendChild(el);
    });

    const style = document.createElement('style');
    style.textContent = `
      @keyframes diamond-float {
        0%, 100% { transform: rotate(45deg) translate(0, 0); opacity: 0.03; }
        25% { transform: rotate(45deg) translate(var(--drift), -20px); opacity: 0.07; }
        50% { transform: rotate(45deg) translate(0, -40px); opacity: 0.05; }
        75% { transform: rotate(45deg) translate(calc(var(--drift) * -1), -20px); opacity: 0.06; }
      }
    `;
    container.appendChild(style);

    return () => { container.innerHTML = ''; };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
