import React from 'react';
import { motion } from 'framer-motion';
import Scramble from './Scramble';

export const Reveal = ({ children, delay = 0, className }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.5, delay }}
  >
    {children}
  </motion.div>
);

const Section = ({ id, kicker, title, children }) => (
  <section id={id} className="section">
    <div className="wrap">
      <Reveal className="section-head">
        <span className="kicker">{kicker}</span>
        <h2><Scramble text={title} /></h2>
      </Reveal>
      {children}
    </div>
  </section>
);

export default Section;
