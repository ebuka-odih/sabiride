import { useEffect } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import Nav from './Nav.jsx';
import Footer from './Footer.jsx';
import Dock from './Dock.jsx';

const savedScroll = new Map();

/**
 * On route change: jump to #hash if present; on back/forward, return to where you were;
 * otherwise start at the top.
 */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  }, []);

  // Remember this entry's scroll position as the user scrolls.
  useEffect(() => {
    const onScroll = () => savedScroll.set(key, window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [key]);

  useEffect(() => {
    if (navType === 'POP' && savedScroll.has(key)) {
      const y = savedScroll.get(key);
      requestAnimationFrame(() => window.scrollTo({ top: y, left: 0, behavior: 'instant' }));
      return undefined;
    }
    // 'instant' overrides the site-wide smooth scrolling so a new page always opens at the top.
    if (!hash) { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); return undefined; }
    const id = hash.slice(1);
    let tries = 0;
    const timer = setInterval(() => {
      const el = document.getElementById(id);
      if (el || ++tries > 20) {
        clearInterval(timer);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
    return () => clearInterval(timer);
  }, [pathname, hash, key, navType]);
  return null;
}

/**
 * Fades each page section up the first time it scrolls into view.
 * Runs after the route's page has rendered (child effects run first).
 */
function useScrollReveal(key) {
  useEffect(() => {
    const els = [...document.querySelectorAll('main > *:not(.hero), body > #root footer')];
    els.forEach((el) => {
      el.classList.remove('in');
      el.classList.add('reveal');
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}

export default function Layout() {
  const { pathname } = useLocation();
  useScrollReveal(pathname);
  return (
    <>
      <ScrollManager />
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Dock />
    </>
  );
}

const DEFAULT_DESCRIPTION = 'Offer your own fare, ride with verified drivers and live-stream your trip. Rides, dispatch, group and shared rides across Nigeria.';

/** Sets document.title and the meta description for the current page. */
export function usePageTitle(title, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    document.title = title ? `${title} | Sabi Ride` : 'Sabi Ride: Anywhere wey you dey go, we sabi am';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
