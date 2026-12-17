import { useEffect } from 'react';

// Feeds the cursor position to whichever `.spot` element is under it, for the glow in CSS.
const useSpotlight = () => {
  useEffect(() => {
    const move = e => {
      const el = e.target.closest?.('.spot');
      if (!el) return;
      const box = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - box.left}px`);
      el.style.setProperty('--my', `${e.clientY - box.top}px`);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
};

export default useSpotlight;
