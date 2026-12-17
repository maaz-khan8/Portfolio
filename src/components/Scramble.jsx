import React, { useEffect, useRef, useState } from 'react';

const GLYPHS = '!<>-_\\/[]{}=+*^?#01';

// Text that "decodes" into place the first time it scrolls into view.
const Scramble = ({ text }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let step = 0;
      timer = setInterval(() => {
        step += 1;
        const done = Math.floor(step / 2);
        setShown([...text].map((c, i) => (
          i < done || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        )).join(''));
        if (done >= text.length) clearInterval(timer);
      }, 30);
    });
    observer.observe(ref.current);
    return () => { observer.disconnect(); clearInterval(timer); };
  }, [text]);

  return (
    <span ref={ref}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{shown}</span>
    </span>
  );
};

export default Scramble;
