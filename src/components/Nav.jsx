import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import { CloseIcon, MenuIcon } from './Icons.jsx';
import { NAV_LINKS } from '../lib/site.js';
import { useDevice } from '../lib/device.js';

/** Link to the download section, or straight to the store on a phone. */
export function GetAppLink({ className, style, children = 'Get the app', onClick }) {
  const { storeUrl } = useDevice();
  if (storeUrl) {
    return <a className={className} style={style} href={storeUrl} target="_blank" rel="noopener noreferrer" onClick={onClick}>{children}</a>;
  }
  return <Link className={className} style={style} to="/#get" onClick={onClick}>{children}</Link>;
}

function useScrollSpy(pathname) {
  const [solid, setSolid] = useState(false);
  const [activeHash, setActiveHash] = useState(null);
  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 30);
      if (pathname !== '/') { setActiveHash(null); return; }
      let cur = null;
      NAV_LINKS.forEach(({ to }) => {
        const i = to.indexOf('#');
        if (i < 0) return;
        const el = document.getElementById(to.slice(i + 1));
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) cur = to;
      });
      setActiveHash(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);
  return { solid, activeHash };
}

export default function Nav() {
  const { pathname } = useLocation();
  const { solid, activeHash } = useScrollSpy(pathname);
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (to) => (to.includes('#') ? to === activeHash : pathname.startsWith(to));
  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav${solid || open ? ' solid' : ''}`}>
        <div className="wrap">
          <Logo />
          <nav className="nav-links" aria-label="Main">
            {NAV_LINKS.map((l) => (
              <Link key={l.to} to={l.to} className={isActive(l.to) ? 'on' : undefined}>{l.label}</Link>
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
        {NAV_LINKS.map((l) => <Link key={l.to} to={l.to} onClick={close}>{l.label}</Link>)}
        <Link to="/blog" onClick={close}>News and updates</Link>
        <GetAppLink onClick={close} />
      </div>
    </>
  );
}
