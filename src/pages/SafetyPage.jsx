import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { VerifiedCard } from '../components/HeroMedia.jsx';
import { LiveTile } from '../components/home/Tiles.jsx';
import { Faq, FinalCta, Safety } from '../components/home/Sections.jsx';
import { ArrowIcon, CheckIcon, PhoneIcon, PinIcon, StarIcon } from '../components/Icons.jsx';
import { usePageTitle } from '../components/Layout.jsx';
import { CONTACT, DRIVER_DOCS } from '../lib/site.js';

const TIPS = [
  { icon: CheckIcon, title: 'Check before you get in', text: "Match the driver's name, car and plate with what the app shows." },
  { icon: PinIcon, title: 'Share your trip', text: 'Start a live stream or share your trip with someone you trust.' },
  { icon: StarIcon, title: 'Rate every trip', text: 'Ratings help keep good drivers and riders on Sabi Ride.' },
  { icon: PhoneIcon, title: 'Tell us about problems', text: `Report anything that felt wrong. Call ${CONTACT.phone} or email ${CONTACT.email}.` },
];

const SAFETY_FAQ = [
  { q: 'Who can watch my live stream?', a: 'Only the people you share it with. Streaming is optional and you choose when to start it.' },
  { q: 'Can drivers stream trips too?', a: 'Yes. Safety works both ways, so drivers can stream a trip just like riders.' },
  { q: 'What happens after a bad rating?', a: 'Ratings are reviewed, and riders or drivers with unsafe or abusive behaviour can be suspended from Sabi Ride.' },
  { q: 'Are dispatch riders verified too?', a: 'Yes. Dispatch riders go through the same document checks as drivers before their first delivery.' },
];

export default function SafetyPage() {
  usePageTitle('Safety', 'Verified drivers, live trip streaming and ratings both ways. How Sabi Ride keeps riders and drivers safe.');
  return (
    <>
      <PageHero
        media={<VerifiedCard />}
        tone="night"
        kicker="Safety"
        title={<>Every trip,<br />protected.</>}
        lede="Verified drivers, live trip streaming and ratings both ways. Built into every ride, for riders and drivers."
      />

      <Safety />

      <section className="section" id="verified">
        <div className="wrap split">
          <div>
            <span className="kicker">Verified drivers</span>
            <h2 className="h2">Checked before the first trip.</h2>
            <p className="lede lede-gap">Nobody drives or delivers with Sabi Ride until these documents have been checked.</p>
          </div>
          <ul className="req-list">
            {DRIVER_DOCS.map((d) => (
              <li key={d}><span className="tick"><CheckIcon /></span>{d}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="moves" id="live">
        <div className="wrap">
          <div className="moves-head">
            <div><span className="kicker">Live trip streaming</span><h2 className="h2">Let them ride along.</h2></div>
            <p className="lede">Share a live view of your ride. The people you trust see the trip as it happens, right up to your arrival.</p>
          </div>
          <div className="bento bento-solo"><LiveTile /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Ride smart</span>
            <h2 className="h2">Four habits for every trip.</h2>
          </div>
          <div className="value-grid">
            {TIPS.map(({ icon: Icon, title, text }) => (
              <article className="value-card" key={title}>
                <span className="icon-chip"><Icon /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Faq items={SAFETY_FAQ} title={<>Safety<br />questions.</>} />

      <section className="band-cta">
        <div className="wrap">
          <div>
            <h2>Drive safely with us</h2>
            <p>Drivers get the same protections: streaming, ratings and verified riders.</p>
          </div>
          <Link to="/drive" className="btn btn-light">Drive with us <ArrowIcon /></Link>
        </div>
      </section>

      <FinalCta showStats={false} />
    </>
  );
}
