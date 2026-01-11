import { useEffect, useState } from 'react';

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Start fading after a short delay
    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 500);

    // Hide completely after fade animation
    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 1500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div id="load" className={fading ? 'fade' : ''}>
      <div className="custom_loader">Loading...</div>
    </div>
  );
}
