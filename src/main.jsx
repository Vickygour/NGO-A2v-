import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

function BootstrapAnimations({ children }) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-animate]'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-animate', 'in');
          if (entry.target.hasAttribute('data-animate-once')) {
            io.unobserve(entry.target);
          }
        }
      });
    }, { root: null, rootMargin: '0px', threshold: 0.15 });

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return children;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BootstrapAnimations>
      <App />
    </BootstrapAnimations>
  </StrictMode>
);
