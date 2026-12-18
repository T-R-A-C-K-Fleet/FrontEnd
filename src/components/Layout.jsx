import { useState } from 'react';
import Icon from './Icon.jsx';

export function PublicNav({ auth = false }) {
  const [open, setOpen] = useState(false);
  return (
    <header className={`public-nav ${open ? 'menu-open' : ''}`}>
      <a className="wordmark" href="#/home">T.R.A.C.K.</a>
      <nav>
        <a href="#/home">Home</a>
        <a href="#/home#about">About</a>
        <a href="#/home#contact">Contact Us</a>
        <a href="#/home#pricing">Pricing</a>
      </nav>
      <div className="public-actions">
        <a href="#/signin">Login</a>
        <a className="button button-blue nav-cta" href={`#/${auth ? 'signin' : 'signup'}`}>{auth ? 'Sign In' : 'Sign up'}</a>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setOpen((o) => !o)}>☰</button>
      </div>
    </header>
  );
}

const sideLinks = [
  ['overview', 'grid', 'Fleet overview'],
  ['metrics', 'gauge', 'Vehicle metrics'],
  ['map', 'pin', 'Live fleet map'],
  ['assign', 'user', 'Assign a truck'],
  ['cargo', 'box', 'Cargo tracking'],
  ['admin', 'plus', 'Admin dashboard'],
];

export function DashFrame({ active, children }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <aside className={`sidebar ${open ? 'mobile-open' : ''}`}>
        <a className="sidebar-logo" href="#/overview" aria-label="T.R.A.C.K. dashboard">T<span>.</span></a>
        <nav>
          {sideLinks.map(([id, glyph, label]) => (
            <a key={id} href={`#/${id}`} className={`side-link ${active === id ? 'active' : ''}`} title={label} aria-label={label}>
              <Icon name={glyph} size={25} />
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <a className="sidebar-help" href="#/admin" title="Fleet settings"><Icon name="user" size={22} /></a>
      </aside>
      <main className="dashboard">
        <div className="mobile-dash-head">
          <a className="wordmark" href="#/overview">T.R.A.C.K.</a>
          <button className="mobile-menu" aria-label="Toggle dashboard navigation" onClick={() => setOpen((o) => !o)}>☰</button>
        </div>
        {children}
      </main>
    </>
  );
}
