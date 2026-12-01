import { useState } from 'react';
import { Link } from 'react-router-dom';

const SRC = {
  header: 'https://www.sabiride.net/images/new/new_logo.png',
  footer: 'https://www.sabiride.net/images/new/new_footer_logo.png',
};

export default function Logo({ variant = 'header' }) {
  const [failed, setFailed] = useState(false);
  return (
    <Link to="/" className="logo" aria-label="Sabi Ride home">
      {failed ? <span>SabiRide</span> : <img src={SRC[variant]} alt="Sabi Ride" onError={() => setFailed(true)} />}
    </Link>
  );
}
