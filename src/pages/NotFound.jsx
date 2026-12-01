import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { usePageTitle } from '../components/Layout.jsx';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <PageHero
      kicker="404"
      title={<>This road<br />no dey.</>}
      lede="The page you're looking for has moved or never existed. Let's get you back on route."
    >
      <div className="hero-actions static">
        <Link to="/" className="btn btn-light">Back home</Link>
        <Link to="/services" className="btn btn-line">See services</Link>
      </div>
    </PageHero>
  );
}
