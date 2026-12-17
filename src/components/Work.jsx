import React from 'react';
import Section, { Reveal } from './Section';

const repo = name => `https://github.com/maaz-khan8/${name}`;
const asset = name => `${process.env.PUBLIC_URL}/${name}`;

const FEATURED = [
  {
    title: 'TripVerse',
    tag: 'AI-powered travel platform · Final year project',
    image: 'tripverse.jpg',
    text: 'Multi-role platform combining transport, hotels, flights, ride-hailing and an AI travel assistant.',
    points: [
      'Unified booking (flights via the Duffel API) with Stripe payments, wallets and refunds.',
      'NestJS and PostgreSQL backend with Prisma, four-role access and AI-human dispute handling.',
      'Gemini 2.5 Flash itineraries, Cloud Vision monument recognition and surge-priced rides.',
    ],
    stack: ['NestJS', 'Next.js', 'PostgreSQL', 'Prisma', 'Socket.IO', 'Stripe', 'Gemini'],
  },
  {
    title: 'Contract Risk Analysis',
    tag: 'Multi-agent AI',
    image: 'Agentic_AI.png',
    text: 'Reviews freelance contracts and flags legal risks with grounded, auditable explanations.',
    points: [
      'CrewAI pipeline (Extractor, Analyst, Researcher, Critic) covering 10 legal risk categories.',
      'RAG with Pinecone and the CUAD dataset for precedent-based, clause-level assessment.',
      'LlamaParse to extract structured content from complex legal PDFs.',
    ],
    stack: ['Python', 'CrewAI', 'Pinecone', 'LlamaParse', 'RAG'],
    link: repo('Automated-Contract-Risk-Analysis'),
  },
];

const DATA = [
  {
    title: 'Air Quality Index Forecasting',
    text: '1h–72h forecasts with Random Forest and Ridge Regression, 124 engineered features, Hopsworks deployment and SHAP analysis.',
    stack: ['Python', 'Hopsworks', 'Streamlit', 'GitHub Actions'],
    link: repo('AirQualityIndex'),
  },
  {
    title: 'T20 Cricket Predictor',
    text: 'XGBoost pipeline on 2016–2024 World Cup data: 71.5% accuracy (AUC 0.77) with live win probability in Streamlit.',
    stack: ['Python', 'XGBoost', 'Scikit-learn', 'Streamlit'],
    link: repo('T20-Cricket-ML-Predictor'),
  },
];

const ARCHIVE = [
  ['Car Bazaar', 'React · Node.js · PostgreSQL', 'CarBazaar'],
  ['Employee Management System', '.NET · SQL Server', 'EmployeeManagementSystem'],
  ['Proxy Server', 'Python · Multi-threading', 'Proxy_Server'],
  ['Cab Management System', 'C++ · Dijkstra', 'Cab_Management_System'],
  ['Hospital Management System', 'C++ · File handling', 'Hospital_management_system'],
  ['Todo List', 'React', 'Todolist_React'],
  ['Amazon Clone', 'HTML · CSS', 'Amazon_Clone'],
  ['Netflix Clone', 'HTML · CSS', 'Netflix_Clone'],
  ['Scoreboard', 'C', 'ScoreBoardProject'],
];

const Tags = ({ items }) => <ul className="tags">{items.map(s => <li key={s}>{s}</li>)}</ul>;

const Work = () => (
  <Section id="work" kicker="Selected work" title="Things I’ve built">
    {FEATURED.map((p, i) => (
      <Reveal key={p.title} className={`feature ${i % 2 ? 'flip' : ''}`}>
        <img src={asset(p.image)} alt="" loading="lazy" />
        <div>
          <span className="kicker">{p.tag}</span>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
          <ul className="points">{p.points.map(t => <li key={t}>{t}</li>)}</ul>
          <Tags items={p.stack} />
          {p.link && <a className="btn" href={p.link} target="_blank" rel="noopener noreferrer">View code ↗</a>}
        </div>
      </Reveal>
    ))}

    <div className="grid two">
      {DATA.map((p, i) => (
        <Reveal key={p.title} delay={i * 0.08} className="card spot">
          <span className="kicker">Data & ML</span>
          <h4>{p.title}</h4>
          <p>{p.text}</p>
          <Tags items={p.stack} />
          <a className="more" href={p.link} target="_blank" rel="noopener noreferrer">View code ↗</a>
        </Reveal>
      ))}
    </div>

    <h3 className="sub">More on GitHub</h3>
    <ul className="archive">
      {ARCHIVE.map(([name, stack, slug]) => (
        <li key={slug}>
          <a href={repo(slug)} target="_blank" rel="noopener noreferrer">
            <strong>{name}</strong>
            <span>{stack}</span>
            <i aria-hidden>↗</i>
          </a>
        </li>
      ))}
    </ul>
  </Section>
);

export default Work;
