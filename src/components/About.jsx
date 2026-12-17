import React from 'react';
import Section, { Reveal } from './Section';

const EDUCATION = [
  ['2026', 'BS Computer Science', 'FAST-NUCES, Karachi · CGPA 3.35 / 4.00'],
  ['2020 – 22', 'A-Levels', 'Credo College · A, A, B'],
  ['2019 – 20', 'O-Levels', 'Karachi Public High School · 5 A*, 2 A, 2 B'],
];

const CERTS = [
  'Supervised Machine Learning: Regression and Classification',
  'What is Data Science?',
];

const About = () => (
  <Section id="about" kicker="About" title="The person behind the APIs">
    <div className="about">
      <Reveal className="photo">
        <img src={`${process.env.PUBLIC_URL}/pic2.jpg`} alt="Maaz Khan" width="400" height="400" loading="lazy" />
      </Reveal>
      <Reveal delay={0.1}>
        <p className="lead">
          I’m a Computer Science graduate from FAST-NUCES who likes taking a feature all the
          way: design, build, test, release and the production support that follows. My
          background spans banking integrations, full-stack products, data and applied AI.
        </p>
        <h3 className="sub">Education</h3>
        {EDUCATION.map(([when, title, text]) => (
          <div className="row" key={title}>
            <span className="when">{when}</span>
            <div><h4>{title}</h4><p>{text}</p></div>
          </div>
        ))}
        <h3 className="sub">Certifications</h3>
        {CERTS.map(title => (
          <div className="row" key={title}>
            <span className="when">Coursera</span>
            <h4>{title}</h4>
          </div>
        ))}
      </Reveal>
    </div>
  </Section>
);

export default About;
