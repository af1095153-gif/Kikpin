'use client';

import { useEffect } from 'react';

const STARTUP_ID = 'b43c33db-defa-472b-b00c-a5597cffa4f7';
const EVENTS = ['pointerdown', 'touchstart', 'keydown', 'scroll'];

export default function DeferredStartupBar() {
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.pathname.startsWith('/embed')) return;
    if (document.querySelector('script[data-startup-id]')) return;
    const load = () => {
      if (document.querySelector('script[data-startup-id]')) return;
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://startupbar.co/widget/loader.js';
      script.setAttribute('data-startup-id', STARTUP_ID);
      document.head.appendChild(script);
      EVENTS.forEach((event) => window.removeEventListener(event, load));
    };
    EVENTS.forEach((event) => window.addEventListener(event, load, { once: true, passive: true }));
    return () => EVENTS.forEach((event) => window.removeEventListener(event, load));
  }, []);

  return null;
}
