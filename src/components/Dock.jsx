import { useEffect, useState } from 'react';
import { GetAppLink } from './Nav.jsx';

/** Floating download bar on small screens; hides at the very top and near the end. */
export default function Dock() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const end = document.body.scrollHeight - window.innerHeight * 1.8;
      setShow(y > window.innerHeight * 0.9 && y < end);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className={`dock${show ? ' show' : ''}`}>
      <div><b>Get Sabi Ride</b><small>Offer your fare and ride safe</small></div>
      <GetAppLink className="btn btn-light">Download</GetAppLink>
    </div>
  );
}
