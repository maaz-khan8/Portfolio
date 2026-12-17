import React, { useEffect, useRef } from 'react';

const COUNT = 260;

// Points spread evenly over a sphere, linked to their near neighbours.
const POINTS = Array.from({ length: COUNT }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / COUNT;
  const r = Math.sqrt(1 - y * y);
  const a = i * Math.PI * (3 - Math.sqrt(5));
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});
const LINKS = [];
POINTS.forEach((p, i) => {
  for (let j = i + 1; j < COUNT; j++) {
    if (Math.hypot(p[0] - POINTS[j][0], p[1] - POINTS[j][1], p[2] - POINTS[j][2]) < 0.27) LINKS.push([i, j]);
  }
});

// A rotating network with "packets" moving along its links. It leans toward the cursor.
const Globe = () => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const packets = Array.from({ length: 28 }, (_, i) => ({ link: (i * 37) % LINKS.length, t: i / 28 }));
    const aim = { x: 0, y: 0 };
    const lean = { x: 0, y: 0 };
    let spin = 0;
    let frame;

    const draw = () => {
      const size = canvas.clientWidth;
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== Math.round(size * dpr)) canvas.width = canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const styles = getComputedStyle(canvas);
      const main = styles.getPropertyValue('--accent').trim();
      const alt = styles.getPropertyValue('--accent-2').trim();

      lean.x += (aim.x - lean.x) * 0.04;
      lean.y += (aim.y - lean.y) * 0.04;
      const ry = spin + lean.x;
      const rx = 0.35 + lean.y;
      const flat = POINTS.map(([x, y, z]) => {
        const x1 = x * Math.cos(ry) + z * Math.sin(ry);
        const z1 = z * Math.cos(ry) - x * Math.sin(ry);
        const y1 = y * Math.cos(rx) - z1 * Math.sin(rx);
        const z2 = z1 * Math.cos(rx) + y * Math.sin(rx);
        const k = (size * 0.4 * 3) / (3 - z2);
        return [size / 2 + x1 * k, size / 2 + y1 * k, (z2 + 1) / 2];
      });

      ctx.strokeStyle = alt;
      ctx.lineWidth = 1;
      LINKS.forEach(([a, b]) => {
        ctx.globalAlpha = 0.04 + 0.3 * flat[a][2] ** 2;
        ctx.beginPath();
        ctx.moveTo(flat[a][0], flat[a][1]);
        ctx.lineTo(flat[b][0], flat[b][1]);
        ctx.stroke();
      });

      const dot = ([x, y, depth], radius, color) => {
        ctx.globalAlpha = 0.15 + 0.85 * depth;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, radius * (0.5 + depth), 0, Math.PI * 2);
        ctx.fill();
      };
      flat.forEach(p => dot(p, 1.3, alt));
      packets.forEach(k => {
        const [a, b] = LINKS[k.link];
        dot(flat[a].map((v, i) => v + (flat[b][i] - v) * k.t), 2.6, main);
        k.t += 0.018;
        if (k.t >= 1) { k.t = 0; k.link = Math.floor(Math.random() * LINKS.length); }
      });
    };

    const loop = () => {
      if (canvas.getBoundingClientRect().bottom > 0) { spin += 0.0025; draw(); }
      frame = requestAnimationFrame(loop);
    };
    const point = e => {
      aim.x = (e.clientX / window.innerWidth - 0.5) * 1.2;
      aim.y = (e.clientY / window.innerHeight - 0.5) * 0.8;
    };

    if (still) draw();
    else {
      loop();
      window.addEventListener('pointermove', point, { passive: true });
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', point);
    };
  }, []);

  return <canvas ref={ref} className="globe" aria-hidden />;
};

export default Globe;
