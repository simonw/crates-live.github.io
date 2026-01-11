import { useState } from 'react';

interface FooterProps {
  onOpenModal: (modal: string) => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="nav-footer navbar is-fixed-bottom" role="navigation" aria-label="footer navigation">
      <div className="navbar-brand logo footer-logo">
        <a className="navbar-item" href="/">
          <img alt="logo" src="/images/logo.svg" />
          <h1>crates | live</h1>
        </a>
        <button
          className="navbar-burger"
          aria-label="menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
      </div>
      <div className={`navbar-menu ${isMenuOpen ? 'is-active' : ''}`} id="footernav">
        <div className="navbar-end">
          <a
            className="navbar-item open-modal"
            onClick={() => onOpenModal('policy')}
          >
            Privacy Policy
          </a>
          <a
            className="navbar-item open-modal"
            onClick={() => onOpenModal('terms')}
          >
            Terms
          </a>
        </div>
      </div>
    </nav>
  );
}
