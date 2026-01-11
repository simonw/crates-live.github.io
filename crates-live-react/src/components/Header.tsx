import { useState } from 'react';

interface HeaderProps {
  onOpenModal: (modal: string) => void;
}

export function Header({ onOpenModal }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="nav-header navbar is-fixed-top" role="navigation" aria-label="main navigation">
      <div className="navbar-brand logo header-logo">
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
      <div className={`navbar-menu ${isMenuOpen ? 'is-active' : ''}`} id="headernav">
        <div className="navbar-end">
          <a
            className="navbar-item open-modal"
            onClick={() => onOpenModal('about')}
          >
            About
          </a>
        </div>
      </div>
    </nav>
  );
}
