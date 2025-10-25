import React, { useState } from 'react'
import "./Navbar.css"

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: 'http://' },
  { label: 'AI Consultant', href: '/#/chatbot' },
  { label: 'Psycho-educational Videos', href: '/#/vid' },
  { label: 'Bookings', href: 'http://' },
  { label: 'Peer Support', href: 'http://' },
];


const getActiveLabel = () => {
  const hash = window.location.hash;
  if (hash === '#/chatbot') return 'AI Consultant';
  if (hash === '#/vid') return 'Psycho-educational Videos';
  return 'Home';
};

const Navbar = () => {
  const [active, setActive] = useState(getActiveLabel());

  React.useEffect(() => {
    const onHashChange = () => setActive(getActiveLabel());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleClick = (label, href) => {
    setActive(label);
    // For SPA navigation, let anchor handle navigation
  };

  return (
    <div>
      <nav>
        <ul>
          {navLinks.map((link, idx) => (
            <React.Fragment key={link.label}>
              <a
                href={link.href}
                className={`nav-link${active === link.label ? ' active' : ''}`}
                onClick={() => handleClick(link.label, link.href)}
              >
                {link.label}
              </a>
              {idx < navLinks.length - 1 && <div className='line'>|</div>}
            </React.Fragment>
          ))}
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
