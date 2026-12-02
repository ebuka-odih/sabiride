import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Logo from './Logo.jsx';
import { CloseIcon, MenuIcon } from './Icons.jsx';
import { NAV_LINKS } from '../lib/site.js';
import { useDevice } from '../lib/device.js';

/** Link to the download section, or straight to the store on a phone. */
export function GetAppLink({ className, style, children = 'Get the app', onClick }) {
  const { storeUrl } = useDevice();
  const navigate = useNavigate();
  if (storeUrl) {
    return <a className={className} style={style} href={storeUrl} target="_blank" rel="noopener noreferrer" onClick={onClick}>{children}</a>;
  }
  // Scroll to this page's download block if it has one; otherwise go to the home page's.
  const go = (e) => {
    e.preventDefault();
    onClick?.();
    const here = document.getElementById('get');
    if (here) here.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else navigate('/#get');
  };
  return <a className={className} style={style} href="/#get" onClick={go}>{children}</a>;
}

function useSolidOnScroll() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return solid;
}

export default function Nav() {
  const { pathname } = useLocation();
  const solid = useSolidOnScroll();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  // While the menu is open: Escape or a tap outside closes it, and the page behind doesn't scroll.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const onDown = (e) => { if (!e.target.closest('.drawer, .burger')) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    document.body.classList.add('menu-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
      document.body.classList.remove('menu-open');
    };
  }, [open]);

  // Sabi Cash is a sub-page of Products, so Products stays highlighted there.
  const isActive = (to) => pathname === to || pathname.startsWith(`${to}/`) || (to === '/products' && pathname === '/sabi-cash');
  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav${solid || open ? ' solid' : ''}`}>
        <div className="wrap">
          <Logo />
          <nav className="nav-links" aria-label="Main">
            {NAV_LINKS.map((l) => (
              <Link key={l.to} to={l.to} className={isActive(l.to) ? 'on' : undefined} aria-current={isActive(l.to) ? 'page' : undefined}>{l.label}</Link>
            ))}
          </nav>
          <div className="nav-right">
            <GetAppLink className="btn btn-light" />
            <button
              className="burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>
      <div className={`drawer${open ? ' open' : ''}`}>
        {NAV_LINKS.map((l) => <Link key={l.to} to={l.to} onClick={close} className={isActive(l.to) ? 'on' : undefined} aria-current={isActive(l.to) ? 'page' : undefined}>{l.label}</Link>)}
        <GetAppLink onClick={close} />
      </div>
    </>
  );
}
