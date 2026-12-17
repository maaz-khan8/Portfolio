import React from 'react';
import Section, { Reveal } from './Section';

const SKILLS = [
  ['Languages', ['JavaScript', 'TypeScript', 'C#', 'Python', 'C/C++', 'Oracle PL/SQL']],
  ['Backend & integration', ['Node.js', '.NET', 'NestJS', 'REST', 'SOAP', 'OAuth 2.0', 'Socket.IO', 'Prisma ORM']],
  ['AI & APIs', ['Google Gemini', 'Cloud Vision', 'CrewAI', 'LlamaParse', 'RAG', 'Stripe', 'Duffel API']],
  ['Data & ML', ['Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'SHAP', 'Hopsworks', 'Streamlit', 'QlikView']],
  ['Databases', ['Oracle', 'PostgreSQL', 'SQL Server', 'MySQL', 'Pinecone']],
  ['Payments domain', ['Bill payments', 'IBFT', 'Home remittance', 'Card transaction processing']],
  ['Frontend', ['Next.js', 'React.js', 'Tailwind CSS', 'HTML/CSS']],
  ['Tools', ['Git/GitHub', 'TFS/Azure DevOps', 'Postman', 'Crystal Reports', 'Linux']],
];

const Skills = () => (
  <Section id="skills" kicker="Toolkit" title="What I work with">
    {SKILLS.map(([label, items]) => (
      <Reveal key={label} className="row">
        <span className="when">{label}</span>
        <ul className="tags big">{items.map(s => <li key={s}>{s}</li>)}</ul>
      </Reveal>
    ))}
  </Section>
);

export default Skills;
