import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchBox } from './components/SearchBox';
import { Graph } from './components/Graph';
import { LoadingScreen } from './components/LoadingScreen';
import {
  AboutModal,
  PrivacyModal,
  TermsModal,
  HelpModal,
} from './components/Modal';

function App() {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [currentCrate, setCurrentCrate] = useState<string | null>(null);
  const [currentVersion, setCurrentVersion] = useState<string | null>(null);

  // Parse URL to get crate name and version
  useEffect(() => {
    const parsePath = () => {
      const path = window.location.pathname;
      const parts = path.split('/').filter(Boolean);

      if (parts.length >= 1) {
        setCurrentCrate(parts[0]);
        if (parts.length >= 2) {
          setCurrentVersion(parts[1]);
        } else {
          // Fetch latest version
          fetchLatestVersion(parts[0]);
        }
      }
    };

    parsePath();

    // Listen for popstate events
    window.addEventListener('popstate', parsePath);
    return () => window.removeEventListener('popstate', parsePath);
  }, []);

  const fetchLatestVersion = async (crateName: string) => {
    try {
      const response = await fetch(
        `https://crates.io/api/v1/crates/${encodeURIComponent(crateName)}`
      );
      const data = await response.json();
      if (data.crate && data.crate.newest_version) {
        setCurrentVersion(data.crate.newest_version);
      }
    } catch (error) {
      console.error('Error fetching crate info:', error);
    }
  };

  const handleCrateSelect = useCallback((crateName: string, version: string) => {
    setCurrentCrate(crateName);
    setCurrentVersion(version);

    // Update URL without full page reload
    const newPath = `/${crateName}/${version}`;
    window.history.pushState({ crateName, version }, '', newPath);
  }, []);

  const handleOpenModal = useCallback((modal: string) => {
    setActiveModal(modal);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseModal();
      }
      if (e.key === '/' && !activeModal) {
        e.preventDefault();
        const input = document.querySelector('.react-autosuggest__input') as HTMLInputElement;
        input?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, handleCloseModal]);

  // Add body classes for fixed navbars
  useEffect(() => {
    document.documentElement.classList.add('has-navbar-fixed-top', 'has-navbar-fixed-bottom');
    return () => {
      document.documentElement.classList.remove('has-navbar-fixed-top', 'has-navbar-fixed-bottom');
    };
  }, []);

  return (
    <>
      <LoadingScreen />
      <div className="notifications-component">
        <div className="notification-container--top-full"></div>
        <div className="notification-container--bottom-full"></div>
        <div className="notification-container--top-left"></div>
        <div className="notification-container--top-right"></div>
        <div className="notification-container--bottom-left"></div>
        <div className="notification-container--bottom-right"></div>
        <div className="notification-container--top-center"></div>
        <div className="notification-container--center">
          <div className="flex-center"></div>
        </div>
        <div className="notification-container--bottom-center"></div>
      </div>

      <Header onOpenModal={handleOpenModal} />

      <div id="app-root">
        <SearchBox onCrateSelect={handleCrateSelect} />
        <Graph crateName={currentCrate} crateVersion={currentVersion} />
        <div id="popup-attach"></div>
      </div>

      <Footer onOpenModal={handleOpenModal} />

      <AboutModal isActive={activeModal === 'about'} onClose={handleCloseModal} />
      <PrivacyModal isActive={activeModal === 'policy'} onClose={handleCloseModal} />
      <TermsModal isActive={activeModal === 'terms'} onClose={handleCloseModal} />
      <HelpModal isActive={activeModal === 'help'} onClose={handleCloseModal} />
    </>
  );
}

export default App;
