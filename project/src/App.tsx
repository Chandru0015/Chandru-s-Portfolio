import { useEffect, useState } from 'react';

export default function App() {
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShowBanner(false), 5000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', background: '#050510' }}>
      <iframe
        src="/portfolio/index.html"
        style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
        title="Chandru T — Cybersecurity Portfolio"
      />


      {showBanner && (
        <div style={{
          position: 'fixed',
          top: '1rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 9999,
          background: 'rgba(8,15,35,0.95)',
          border: '1px solid rgba(0,212,255,0.3)',
          borderRadius: '12px',
          padding: '0.75rem 1.5rem',
          color: '#00d4ff',
          fontFamily: 'monospace',
          fontSize: '0.8rem',
          letterSpacing: '1px',
          backdropFilter: 'blur(10px)',
          whiteSpace: 'nowrap',
          animation: 'fadeIn 0.5s ease',
        }}>
          <p>Welcome to my portfolio!</p>
        </div>
      )}
    </div>
  );
}
