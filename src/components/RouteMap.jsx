import React, { useState } from 'react';

const ROUTES = [
  {
    id: 'bank',
    source: 'Digital banking',
    target: '1LINK',
    note: 'Telecom bundle purchases over the 1LINK Open API, with bill payments passed to the switch.',
    stack: ['REST', 'OAuth 2.0', 'SOAP', 'Oracle'],
  },
  {
    id: 'card',
    source: 'Switch',
    target: 'IRIS 5',
    note: 'Migrating a bank’s switch: card, customer and account APIs.',
    stack: ['APIs', 'PL/SQL', 'Reports', 'Postman'],
  },
  {
    id: 'remit',
    source: 'Remittance',
    target: 'Regulator',
    note: 'Purpose-code mapping and ISO Alpha-3 country codes for regulatory reporting.',
    stack: ['Moneta', 'Mapping rules', 'DTR report'],
  },
];

const ROWS = [40, 120, 200];

const Diagram = ({ active, onSelect }) => (
  <svg className="diagram" viewBox="0 0 520 240" role="group" aria-label="Systems I work on. Choose a route.">
    {ROUTES.map((r, i) => {
      const y = ROWS[i];
      const path = `M150 ${y} C205 ${y} 195 120 250 120 L290 120 C345 120 325 ${y} 380 ${y}`;
      return (
        <g
          key={r.id}
          className={r.id === active ? 'route on' : 'route'}
          role="button"
          tabIndex={0}
          aria-pressed={r.id === active}
          aria-label={`${r.source} to ${r.target}`}
          onClick={() => onSelect(r.id)}
          onKeyDown={e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(r.id); }
          }}
        >
          <path d={path} />
          <rect x="2" y={y - 22} width="148" height="44" rx="22" />
          <text x="76" y={y + 4}>{r.source}</text>
          <rect x="380" y={y - 22} width="138" height="44" rx="22" />
          <text x="449" y={y + 4}>{r.target}</text>
        </g>
      );
    })}
    <circle className="hub" cx="270" cy="120" r="34" />
    <text className="hub-text" x="270" y="126">MK</text>
  </svg>
);

const RouteMap = () => {
  const [active, setActive] = useState('bank');
  const route = ROUTES.find(r => r.id === active);

  return (
    <div className="panel spot">
      <Diagram active={active} onSelect={setActive} />
      <div aria-live="polite">
        <span className="kicker">Route trace</span>
        <p>{route.note}</p>
        <ul className="tags">{route.stack.map(x => <li key={x}>{x}</li>)}</ul>
      </div>
    </div>
  );
};

export default RouteMap;
