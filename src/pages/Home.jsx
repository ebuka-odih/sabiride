import Hero from '../components/home/Hero.jsx';
import LaunchVideo from '../components/home/LaunchVideo.jsx';
import Moves from '../components/home/Tiles.jsx';
import { Band, DriveSection, Faq, FinalCta, Journey, Safety } from '../components/home/Sections.jsx';
import { usePageTitle } from '../components/Layout.jsx';

export default function Home() {
  usePageTitle(null);
  return (
    <>
      <Hero />
      <LaunchVideo />
      <Band />
      <Moves more={{ to: '/services', label: 'See all six services' }} />
      <Journey more={{ to: '/how-it-works', label: 'How it works in detail' }} />
      <Safety more={{ to: '/safety', label: 'More on safety' }} />
      <DriveSection />
      <Faq />
      <FinalCta />
    </>
  );
}
