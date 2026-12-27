'use client';

import { useEffect } from 'react';

export default function PwaRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    if (typeof window === 'undefined' || !window.isSecureContext || !('serviceWorker' in navigator)) return;

    const register = () => {
      try {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
      } catch {
        // Registration must never break the page.
      }
    };

    if (document.readyState === 'complete') {
      register();
      return;
    }

    window.addEventListener('load', register, { once: true });
    return () => window.removeEventListener('load', register);
  }, []);

  return null;
}
