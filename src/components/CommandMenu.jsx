import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const go = id => () => document.getElementById(id)?.scrollIntoView();
const visit = url => () => window.open(url, '_blank', 'noopener');

// Ctrl/⌘ + K menu. The native <dialog> handles focus trapping and Esc.
const CommandMenu = () => {
  const { toggleTheme } = useTheme();
  const dialog = useRef(null);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);

  const commands = [
    ['Go to experience', go('experience')],
    ['Go to work', go('work')],
    ['Go to skills', go('skills')],
    ['Go to about', go('about')],
    ['Go to contact', go('contact')],
    ['Open résumé', visit(`${process.env.PUBLIC_URL}/resume.pdf`)],
    ['Email Maaz', () => { window.location.href = 'mailto:khan.maaz8@outlook.com'; }],
    ['Open GitHub', visit('https://github.com/maaz-khan8')],
    ['Open LinkedIn', visit('https://www.linkedin.com/in/maaz-khan-5b9b12240/')],
    ['Toggle light / dark', toggleTheme],
  ];
  const matches = commands.filter(([label]) => label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const key = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const d = dialog.current;
        if (d.open) d.close();
        else { setQuery(''); setIndex(0); d.showModal(); }
      }
    };
    const open = () => { setQuery(''); setIndex(0); dialog.current.showModal(); };
    window.addEventListener('keydown', key);
    window.addEventListener('open-commands', open);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('open-commands', open);
    };
  }, []);

  const run = command => {
    dialog.current.close();
    command[1]();
  };

  const onKeyDown = e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setIndex(i => (i + step + matches.length) % (matches.length || 1));
    } else if (e.key === 'Enter' && matches[index]) {
      e.preventDefault();
      run(matches[index]);
    }
  };

  return (
    <dialog
      ref={dialog}
      className="menu"
      aria-label="Command menu"
      onClick={e => e.target === dialog.current && dialog.current.close()}
    >
      <input
        value={query}
        onChange={e => { setQuery(e.target.value); setIndex(0); }}
        onKeyDown={onKeyDown}
        placeholder="> type a command"
        aria-label="Search commands"
      />
      <ul>
        {matches.map((command, i) => (
          <li key={command[0]}>
            <button className={i === index ? 'on' : ''} onClick={() => run(command)} onMouseEnter={() => setIndex(i)}>
              {command[0]}
            </button>
          </li>
        ))}
        {!matches.length && <li className="empty">No matching command</li>}
      </ul>
    </dialog>
  );
};

export default CommandMenu;
