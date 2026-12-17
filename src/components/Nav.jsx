import React from 'react';
import { SunIcon, MoonIcon } from '@heroicons/react/24/solid';
import { useTheme } from '../context/ThemeContext';

const LINKS = [
  ['experience', 'Experience'],
  ['work', 'Work'],
  ['skills', 'Skills'],
  ['about', 'About'],
  ['contact', 'Contact'],
];

const Nav = () => {
  const { theme, toggleTheme } = useTheme();
  const Icon = theme === 'dark' ? SunIcon : MoonIcon;

  return (
    <header className="nav">
      <a className="nav-logo" href="#top" aria-label="Back to top">MK<span>.</span></a>
      <nav aria-label="Primary">
        {LINKS.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>
      <button className="nav-cmd" onClick={() => window.dispatchEvent(new Event('open-commands'))} aria-label="Open command menu">
        ⌘K
      </button>
      <button
        className="nav-theme"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      >
        <Icon width={18} height={18} />
      </button>
    </header>
  );
};

export default Nav;
