import React from 'react';
import { motion } from 'framer-motion';
import Globe from './Globe';
import Scramble from './Scramble';

const STACK = ['Oracle PL/SQL', '.NET', 'Node.js', 'NestJS', 'Next.js', 'Python', 'REST', 'SOAP', 'OAuth 2.0', 'RAG', 'CrewAI', 'Pinecone', 'PostgreSQL'];

const rise = delay => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

const Hero = () => (
  <section id="top" className="hero">
    <div className="wrap hero-grid">
      <div>
        <motion.p className="status" {...rise(0)}>
          <i /> Software Engineer at TPS Worldwide · Karachi
        </motion.p>
        <motion.h1 {...rise(0.08)}>
          <Scramble text="Maaz Khan" />
          <span>Payment systems &amp; applied AI.</span>
        </motion.h1>
        <motion.p className="lead" {...rise(0.16)}>
          I work on digital banking, home remittance and card switching: REST and SOAP
          integrations and Oracle PL/SQL, from design through production support. I also
          bring a full-stack, data and AI background in Next.js, NestJS, RAG and multi-agent
          LLM systems.
        </motion.p>
        <motion.div className="actions" {...rise(0.24)}>
          <a className="btn solid" href="#work">See my work</a>
          <a className="btn" href={`${process.env.PUBLIC_URL}/resume.pdf`} download="Maaz_Khan_Resume.pdf">
            Download résumé
          </a>
        </motion.div>
      </div>
      <Globe />
    </div>

    <div className="marquee" aria-hidden>
      <div>
        {[...STACK, ...STACK].map((s, i) => <span key={i}>{s}</span>)}
      </div>
    </div>
  </section>
);

export default Hero;
