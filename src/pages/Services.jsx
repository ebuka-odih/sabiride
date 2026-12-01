import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Moves from '../components/home/Tiles.jsx';
import { FinalCta, Journey } from '../components/home/Sections.jsx';
import { ArrowIcon, BagIcon, BowlIcon, BoxIcon, CarSimpleIcon, SplitIcon, UsersIcon, WalletIcon } from '../components/Icons.jsx';
import { StoreButtons } from '../components/StoreButtons.jsx';
import { usePageTitle } from '../components/Layout.jsx';

const SERVICES = [
  { icon: CarSimpleIcon, title: 'Rides', text: 'Offer your own fare for a trip across town. A verified driver accepts, and you see who is coming before they arrive.', points: ['You set the price', 'Verified drivers', 'Live-stream the trip'] },
  { icon: BoxIcon, title: 'Dispatch', text: 'Send documents, food or parcels with our dispatch riders and follow the delivery from pickup to drop-off.', points: ['Same-day across town', 'Track every step', 'Riders checked like drivers'] },
  { icon: UsersIcon, title: 'Group rides', text: 'Move friends, family or a team together in one booking instead of juggling several cars.', points: ['One booking', 'Everyone on one trip', 'Split it how you like'] },
  { icon: SplitIcon, title: 'Shared rides', text: 'Going the same way as another rider? Share the car and split the fare between you.', points: ['Lower fare', 'Matched by route', 'Same safety features'] },
];

const MORE = [
  { icon: BowlIcon, title: 'Food delivery', text: 'Meals from places you love, brought to your door by Sabi riders.' },
  { icon: BagIcon, title: 'Grocery delivery', text: 'Your shopping list picked up and delivered so you can skip the market run.' },
  { icon: WalletIcon, title: 'Sabi Cash', text: 'A wallet for paying for trips and deliveries in the Sabi Ride app.', href: 'https://sabicash.sabiride.net' },
];

export default function Services() {
  usePageTitle('Services');
  return (
    <>
      <PageHero
        kicker="Services"
        title={<>Every way to move,<br />in one app.</>}
        lede="Rides at your price, dispatch, group and shared trips. Same verified drivers, same live-streaming, same fair fares."
      >
        <StoreButtons />
      </PageHero>

      <section className="section" id="all">
        <div className="wrap">
          <div className="svc-grid">
            {SERVICES.map(({ icon: Icon, title, text, points }) => (
              <article className="svc-card" key={title}>
                <span className="icon-chip"><Icon /></span>
                <h3>{title}</h3>
                <p>{text}</p>
                <ul className="ticks">{points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Moves
        id="try"
        kicker="See them working"
        title={<>Try it before<br />you download.</>}
        lede="Drag the fare, tap Find a driver, and watch each service play out the way it does in the app."
      />

      <section className="section" id="more">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">More from Sabi</span>
            <h2 className="h2">Beyond the ride.</h2>
          </div>
          <div className="more-grid">
            {MORE.map(({ icon: Icon, title, text, href }) => {
              const body = (
                <>
                  <span className="icon-chip"><Icon /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {href && <span className="text-link">Visit Sabi Cash <ArrowIcon /></span>}
                </>
              );
              return href
                ? <a key={title} className="more-card" href={href} target="_blank" rel="noopener noreferrer">{body}</a>
                : <div key={title} className="more-card">{body}</div>;
            })}
          </div>
        </div>
      </section>

      <Journey id="how" />

      <section className="band-cta">
        <div className="wrap">
          <div>
            <h2>Own a car or a bike?</h2>
            <p>Drive or deliver with Sabi Ride and keep every naira of the fare.</p>
          </div>
          <Link to="/drive" className="btn btn-light">Drive with us <ArrowIcon /></Link>
        </div>
      </section>

      <FinalCta showStats={false} />
    </>
  );
}
