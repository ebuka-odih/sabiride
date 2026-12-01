import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { OfferStack } from '../components/HeroMedia.jsx';
import { RidesTile } from '../components/home/Tiles.jsx';
import { Faq, FinalCta, Journey } from '../components/home/Sections.jsx';
import { ArrowIcon, NairaIcon, ShieldIcon, VideoIcon } from '../components/Icons.jsx';
import { StoreButtons } from '../components/StoreButtons.jsx';
import { usePageTitle } from '../components/Layout.jsx';

const WHY = [
  { icon: NairaIcon, title: 'You set the price', text: 'Offer the fare you want to pay. The fare a driver accepts is the fare you pay, with no surge at the end.' },
  { icon: ShieldIcon, title: 'You know who is coming', text: "See your driver's name, car, plate and rating before they arrive. Every driver is verified first." },
  { icon: VideoIcon, title: 'Others can ride along', text: 'Stream the trip live so the people who care can watch until you arrive.' },
];

const RIDER_FAQ = [
  { q: 'What if no driver accepts my offer?', a: 'Raise your fare a little and send it again. Offers close to the usual price for the trip are accepted fastest.' },
  { q: 'Can the price change during the trip?', a: 'No. The fare you agreed with the driver before the trip is the fare you pay.' },
  { q: 'How do I know my driver is who the app says?', a: "Check the name, car and plate shown in the app before you get in. Every driver's licence, NIN and vehicle documents are checked before they can drive." },
  { q: 'Can I book for someone else or a group?', a: 'Yes. Group rides move friends and family together in one booking, and you can stream the trip so you can watch them arrive.' },
];

export default function HowItWorks() {
  usePageTitle('How it works', 'Set your trip, offer your fare, meet a verified driver and stream the ride live. How a Sabi Ride trip works.');
  return (
    <>
      <PageHero
        media={<OfferStack />}
        kicker="How it works"
        title={<>Your fare. Your driver.<br />Your trip.</>}
        lede="Sabi Ride works differently from other ride apps: you make the offer, a verified driver accepts, and you can stream the ride live."
      >
        <StoreButtons />
      </PageHero>

      <Journey />

      <section className="moves" id="try">
        <div className="wrap">
          <div className="moves-head">
            <div><span className="kicker">Try it here</span><h2 className="h2">Make an offer.</h2></div>
            <p className="lede">Drag the slider to set your fare, then tap Find a driver to see what happens next in the app.</p>
          </div>
          <div className="bento bento-solo"><RidesTile /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Why riders choose Sabi</span>
            <h2 className="h2">No surprises.</h2>
          </div>
          <div className="more-grid">
            {WHY.map(({ icon: Icon, title, text }) => (
              <div className="more-card" key={title}>
                <span className="icon-chip"><Icon /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq items={RIDER_FAQ} title={<>Rider<br />questions.</>} />

      <section className="band-cta">
        <div className="wrap">
          <div>
            <h2>Driving instead of riding?</h2>
            <p>See how drivers and dispatch riders get started.</p>
          </div>
          <Link to="/drive" className="btn btn-light">Drive with us <ArrowIcon /></Link>
        </div>
      </section>

      <FinalCta showStats={false} />
    </>
  );
}
