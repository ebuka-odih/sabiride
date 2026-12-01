import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { GetAppLink } from './Nav.jsx';

/**
 * Floating download bar on small screens. Hidden near the top, on the sign-up page,
 * and while the page's own download block is on screen.
 */
export default function Dock() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [getVisible, setGetVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setGetVisible(false);
    const target = document.getElementById('get') || document.querySelector('footer');
    if (!target) return undefined;
    const io = new IntersectionObserver(([e]) => setGetVisible(e.isIntersecting), { threshold: 0 });
    io.observe(target);
    return () => io.disconnect();
  }, [pathname]);

  const show = scrolled && !getVisible && pathname !== '/signup';
  return (
    <div className={`dock${show ? ' show' : ''}`} aria-hidden={!show} {...(show ? {} : { inert: '' })}>
      <div><b>Get Sabi Ride</b><small>Offer your fare and ride safe</small></div>
      <GetAppLink className="btn btn-light">Download</GetAppLink>
    </div>
  );
}
