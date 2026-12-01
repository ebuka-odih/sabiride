import Hero from '../components/home/Hero.jsx';
import Moves from '../components/home/Tiles.jsx';
import { Band, DriveSection, Faq, FinalCta, Journey, Safety } from '../components/home/Sections.jsx';
import { usePageTitle } from '../components/Layout.jsx';

export default function Home() {
  usePageTitle(null);
  return (
    <>
      <Hero />
      <Band />
      <Moves />
      <Journey />
      <Safety />
      <DriveSection />
      <Faq />
      <FinalCta />
    </>
  );
}
