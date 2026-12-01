import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { ServicesCar } from '../components/HeroMedia.jsx';
import Moves from '../components/home/Tiles.jsx';
import { FinalCta, Journey } from '../components/home/Sections.jsx';
import { ArrowIcon, BagIcon, BowlIcon, BoxIcon, CarSimpleIcon, NairaIcon, ShieldIcon, SplitIcon, StarIcon, VideoIcon, WalletIcon } from '../components/Icons.jsx';
import { StoreButtons } from '../components/StoreButtons.jsx';
import { usePageTitle } from '../components/Layout.jsx';
import { GetAppLink } from '../components/Nav.jsx';

/* Service list as described on sabiride.net/services */
const SERVICES = [
  { id: 'rides', icon: CarSimpleIcon, group: 'Rides', title: 'Ride hailing', text: 'Request a ride and get matched with a verified driver using their own vehicle.', points: ['Offer your own fare', 'Verified drivers', 'Live trip streaming'] },
  { id: 'sharing', icon: SplitIcon, group: 'Rides', title: 'Ride sharing', text: 'Share your ride with other commuters going your way and split the fare, or book a group ride with friends.', points: ['Split the fare', 'Group rides with friends', 'Fewer cars on the road'] },
  { id: 'vip', icon: StarIcon, group: 'Rides', title: 'VIP ride', text: 'A premium ride for when the trip matters.', points: ['Extra comfort', 'Premium experience', 'Great for special trips'] },
  { id: 'dispatch', icon: BoxIcon, group: 'Delivery', title: 'Dispatch', text: 'Send packages and parcels across town with our dispatch riders.', points: ['Swift pickup and drop-off', 'Dispatch riders near you', 'Coordinated end to end'] },
  { id: 'food', icon: BowlIcon, group: 'Delivery', title: 'Food delivery', text: 'Get meals from your favourite spots brought straight to your door by a Sabi rider.', points: ['Your favourite spots', 'Delivered to your door'] },
  { id: 'groceries', icon: BagIcon, group: 'Delivery', title: 'Groceries', text: 'Have groceries and everyday essentials picked up and delivered to your location.', points: ['Everyday essentials', 'Picked up for you'] },
];

const INCLUDED = [
  { icon: ShieldIcon, title: 'Verified drivers', text: "Driver's licence, NIN and vehicle documents are checked before anyone drives." },
  { icon: VideoIcon, title: 'Live trip streaming', text: 'Share a live view of your trip with the people you trust.' },
  { icon: NairaIcon, title: 'Fair, transparent fares', text: 'Offer your fare before the trip starts. No surprises at the end.' },
  { icon: StarIcon, title: 'Ratings both ways', text: 'Riders and drivers rate each other after every trip.' },
];

const GET_STARTED = [
  { title: 'Download the app', text: 'Get Sabi Ride from the App Store or Google Play.' },
  { title: 'Choose a service', text: 'Ride, share, go VIP, or send something across town.' },
  { title: 'Ride or send', text: 'Offer your fare, meet your verified driver or rider, and go.' },
];

export default function Services() {
  usePageTitle('Services', 'Ride hailing, ride sharing, VIP rides, dispatch, food delivery and groceries. One app for every trip across Nigerian cities.');
  return (
    <>
      <PageHero
        media={<ServicesCar />}
        kicker="Services"
        title={<>One app for<br />every trip.</>}
        lede="Rides, deliveries and more. Whether you're heading to work, sending a package or moving the whole crew, Sabi Ride gets you there safely and at a fair price."
      >
        <StoreButtons />
      </PageHero>

      <section className="section" id="all">
        <div className="wrap">
          <div className="svc-grid svc-grid-3">
            {SERVICES.map(({ id, icon: Icon, group, title, text, points }) => (
              <article className="svc-card" key={id} id={`svc-${id}`}>
                <div className="svc-top"><span className="icon-chip"><Icon /></span><span className="svc-group">{group}</span></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <ul className="ticks">{points.map((p) => <li key={p}>{p}</li>)}</ul>
                <GetAppLink className="text-link svc-cta">Book in the app <ArrowIcon /></GetAppLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-paper" id="included">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Included with every trip</span>
            <h2 className="h2">Safe and fair, every time.</h2>
          </div>
          <div className="value-grid">
            {INCLUDED.map(({ icon: Icon, title, text }) => (
              <article className="value-card" key={title}>
                <span className="icon-chip"><Icon /></span>
                <h3>{title}</h3>
                <p>{text}</p>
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

      <Journey
        id="start"
        steps={GET_STARTED}
        title="Get started in three steps."
        lede="Download the app, pick what you need and you're on your way."
      />

      <section className="section" id="more">
        <div className="wrap">
          <a className="more-card cash-card" href="https://sabicash.sabiride.net" target="_blank" rel="noopener noreferrer">
            <span className="icon-chip"><WalletIcon /></span>
            <div>
              <h3>Sabi Cash</h3>
              <p>Part of the Sabi Ride family of products.</p>
            </div>
            <span className="text-link">Visit Sabi Cash <ArrowIcon /></span>
          </a>
        </div>
      </section>

      <section className="band-cta">
        <div className="wrap">
          <div>
            <h2>Own a car or a bike?</h2>
            <p>Pay a small daily fee, keep 100% of your earnings and get paid daily.</p>
          </div>
          <Link to="/drive" className="btn btn-light">Drive with us <ArrowIcon /></Link>
        </div>
      </section>

      <FinalCta showStats={false} />
    </>
  );
}
