import React from 'react';
import Section, { Reveal } from './Section';
import RouteMap from './RouteMap';

const TPS_PROJECTS = [
  {
    name: 'Switch migration',
    meta: 'IRIS 3 → IRIS 5',
    points: [
      'Developed REST APIs for bulk e-commerce window deactivation, customer registration and account registration.',
      'Built card status file import/export processes and transaction and card reports with Oracle packages.',
      'Tested the migrated API suite and built its Postman test collection.',
    ],
  },
  {
    name: '1LINK telecom bundles',
    meta: 'Digital banking',
    points: [
      'Built two REST APIs on the 1LINK Open API (OAuth 2.0) to list telecom companies and bundles in the app.',
      'Extended the bill payment API to send bundle IDs to the switch via SOAP; set routing and timeouts in Oracle.',
    ],
  },
  {
    name: 'Remittance purpose & country codes',
    meta: 'Moneta',
    points: [
      'Built configurable purpose-code to interbank product-code mapping with fallback rules and bulk-import validation.',
      'Converted country codes to ISO Alpha-3 in the DTR regulatory report; supported go-live and production issues.',
    ],
  },
];

const INTERNSHIPS = [
  {
    role: 'Data Science Intern',
    org: '10Pearls',
    when: 'Sep – Nov 2025',
    text: 'Built a multi-horizon AQI forecasting system with feature pipelines on the Hopsworks Feature Store, automated retraining, SHAP explainability and a real-time Streamlit alerting dashboard.',
  },
  {
    role: 'Data & AI Intern',
    org: 'Bank Islami Pakistan Ltd.',
    when: 'Jul – Aug 2025',
    text: 'Cleaned, transformed and validated large financial datasets and designed QlikView dashboards for executive decision-making.',
  },
  {
    role: 'SQA Intern',
    org: 'Think Digitally',
    when: 'Mar – Jun 2026',
    text: 'Tested a law application end to end, from test case design to defect tracking.',
  },
];

const Experience = () => (
  <Section id="experience" kicker="Experience" title="Where I’ve worked">
    <Reveal><RouteMap /></Reveal>

    <Reveal className="job-head">
      <div>
        <h3>Software Engineer, TPS Worldwide</h3>
      </div>
      <span className="live">Jul 2026 – Present</span>
    </Reveal>

    <div className="grid three">
      {TPS_PROJECTS.map((p, i) => (
        <Reveal key={p.name} delay={i * 0.08} className="card spot">
          <span className="kicker">{p.meta}</span>
          <h4>{p.name}</h4>
          <ul className="points">{p.points.map(t => <li key={t}>{t}</li>)}</ul>
        </Reveal>
      ))}
    </div>

    <h3 className="sub">Internships</h3>
    {INTERNSHIPS.map(x => (
      <Reveal key={x.org} className="row">
        <span className="when">{x.when}</span>
        <div>
          <h4>{x.role} <span>· {x.org}</span></h4>
          <p>{x.text}</p>
        </div>
      </Reveal>
    ))}
  </Section>
);

export default Experience;
