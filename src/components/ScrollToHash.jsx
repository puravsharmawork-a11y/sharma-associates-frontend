import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Scrolls to the element matching the URL hash whenever the location changes.
// Needed because react-router doesn't do this automatically on route change.
export default function ScrollToHash() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (hash) {
      // Wait a tick so the target page has rendered its sections first.
      const id = hash.replace('#', '');
      const scroll = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
      // Try immediately, then again shortly after (in case of layout shift/images).
      requestAnimationFrame(scroll);
      const timeout = setTimeout(scroll, 300);
      return () => clearTimeout(timeout);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [hash, pathname]);

  return null;
}