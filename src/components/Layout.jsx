import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Nav from './Nav.jsx';
import Footer from './Footer.jsx';
import Dock from './Dock.jsx';

/** On route change: jump to #hash if present, otherwise to the top. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return undefined; }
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
  }, [pathname, hash]);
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

/** Sets document.title for the current page. */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Sabi Ride` : 'Sabi Ride: Anywhere wey you dey go, we sabi am';
  }, [title]);
}
