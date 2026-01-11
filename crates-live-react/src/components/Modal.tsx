interface ModalProps {
  isActive: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ isActive, onClose, title, children }: ModalProps) {
  if (!isActive) return null;

  return (
    <div className={`modal ${isActive ? 'is-active' : ''}`}>
      <div className="modal-background" onClick={onClose}></div>
      <div className="modal-content">
        <div className="modal-card">
          <header className="modal-card-head">
            <p className="modal-card-title">{title}</p>
            <button className="modal-close" aria-label="close" onClick={onClose}></button>
          </header>
          <section className="modal-card-body">
            <div className="content">
              {children}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export function AboutModal({ isActive, onClose }: { isActive: boolean; onClose: () => void }) {
  return (
    <Modal isActive={isActive} onClose={onClose} title="About crates.live">
      <p>
        <strong>crates.live</strong> is a visualization tool for Rust crate dependencies.
        It helps developers understand the dependency graph of their Rust projects.
      </p>
      <p>
        Simply type a crate name in the search box, select a version, and click "Visualize"
        to see the dependency tree rendered as an interactive graph.
      </p>
      <h3>Features</h3>
      <ul>
        <li>Search and autocomplete for crate names</li>
        <li>Version selection for each crate</li>
        <li>Interactive dependency graph visualization</li>
        <li>Click on nodes to explore transitive dependencies</li>
      </ul>
      <p>
        Data is sourced from <a href="https://crates.io" target="_blank" rel="noopener noreferrer">crates.io</a>,
        the official Rust package registry.
      </p>
    </Modal>
  );
}

export function PrivacyModal({ isActive, onClose }: { isActive: boolean; onClose: () => void }) {
  return (
    <Modal isActive={isActive} onClose={onClose} title="Privacy Policy">
      <p>
        <strong>crates.live</strong> is committed to protecting your privacy.
      </p>
      <h3>Data Collection</h3>
      <p>
        We do not collect, store, or process any personal information.
        We do not use Google Analytics, advertising networks, or any third-party tracking services.
      </p>
      <h3>Cookies</h3>
      <p>
        This website does not use cookies for tracking purposes.
        Any cookies used are strictly necessary for the website to function.
      </p>
      <h3>External APIs</h3>
      <p>
        We fetch crate information from the crates.io API. Your searches are sent directly
        to crates.io and are subject to their privacy policy.
      </p>
      <h3>Contact</h3>
      <p>
        If you have any questions about this privacy policy, please contact us through GitHub.
      </p>
    </Modal>
  );
}

export function TermsModal({ isActive, onClose }: { isActive: boolean; onClose: () => void }) {
  return (
    <Modal isActive={isActive} onClose={onClose} title="Terms of Service">
      <p>
        By using <strong>crates.live</strong>, you agree to the following terms:
      </p>
      <h3>Use of Service</h3>
      <p>
        This service is provided "as is" without warranty of any kind.
        You may use this service for personal and commercial purposes.
      </p>
      <h3>Data Accuracy</h3>
      <p>
        While we strive to provide accurate information, we cannot guarantee
        the accuracy or completeness of the dependency data displayed.
        Always verify dependencies against official sources.
      </p>
      <h3>Limitations</h3>
      <p>
        We reserve the right to limit or restrict access to the service
        to prevent abuse or ensure fair usage.
      </p>
      <h3>Changes</h3>
      <p>
        We may update these terms from time to time.
        Continued use of the service constitutes acceptance of any changes.
      </p>
    </Modal>
  );
}

export function HelpModal({ isActive, onClose }: { isActive: boolean; onClose: () => void }) {
  return (
    <Modal isActive={isActive} onClose={onClose} title="Help">
      <h3>How to Use</h3>
      <ol>
        <li>Type a Rust crate name in the search box</li>
        <li>Select from the autocomplete suggestions</li>
        <li>Choose a version (optional)</li>
        <li>Click "Visualize" to generate the dependency graph</li>
      </ol>
      <h3>Navigation</h3>
      <ul>
        <li><strong>Pan:</strong> Click and drag on the graph area</li>
        <li><strong>Zoom:</strong> Use scroll wheel or pinch gesture</li>
        <li><strong>Expand:</strong> Click on a node to see its dependencies</li>
      </ul>
      <h3>Keyboard Shortcuts</h3>
      <ul>
        <li><kbd>Esc</kbd> - Close modals</li>
        <li><kbd>/</kbd> - Focus search box</li>
        <li><kbd>Enter</kbd> - Visualize selected crate</li>
      </ul>
    </Modal>
  );
}
