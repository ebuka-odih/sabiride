import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { AboutPhoto } from '../components/HeroMedia.jsx';
import { FinalCta, Stats } from '../components/home/Sections.jsx';
import { ArrowIcon, CheckIcon, MailIcon, PhoneIcon, PinIcon, ShieldIcon, SplitIcon, StarIcon, TrendIcon } from '../components/Icons.jsx';
import { usePageTitle } from '../components/Layout.jsx';
import { CONTACT, DAILY_FEE } from '../lib/site.js';
import { fmt } from '../lib/motion.js';

/* Copy and values from sabiride.net/about */
const VALUES = [
  { icon: TrendIcon, title: 'Innovate continuously', text: 'We invest in modern technology, like live trip streaming and fare offers, to make every trip better.' },
  { icon: ShieldIcon, title: 'Prioritise comfort and safety', text: 'Verified drivers, live-streamed trips and ratings on every ride.' },
  { icon: SplitIcon, title: 'Champion sustainability', text: 'Shared and group rides mean more people moving in fewer cars.' },
  { icon: StarIcon, title: 'Deliver exceptional service', text: 'From booking to drop-off, every step should feel easy.' },
];

const FOR_RIDERS = [
  'Offer the fare that works for you',
  'Ride with drivers verified by licence, NIN and vehicle documents',
  'Live-stream your trip to the people you trust',
  'Share rides or book a group ride',
];

const FOR_DRIVERS = [
  `Pay a daily fee as low as ₦${fmt(DAILY_FEE)} and keep 100% of your earnings`,
  'Get paid daily',
  'Go online and offline whenever you want',
  'Drive with your car or deliver as a dispatch rider',
];

export default function About() {
  usePageTitle('About us', "Sabi Ride is a social ride-hailing and ride-sharing platform made in Abuja, built around convenience, safety and efficiency.");
  return (
    <>
      <PageHero
        media={<AboutPhoto />}
        kicker="About Sabi Ride"
        title={<>Driven by safety,<br />fueled by convenience.</>}
        lede="We're building a safer, fairer way to move around Nigerian cities, for the riders who travel with us and the drivers who power every trip."
      />

      <section className="section">
        <div className="wrap split">
          <div>
            <span className="kicker">Our story</span>
            <h2 className="h2">Made in Abuja for Nigerian cities.</h2>
          </div>
          <div className="prose">
            <p>We started with a simple idea: build a transportation app that fits the way Nigerians actually move.</p>
            <p>Sabi Ride is a social ride-hailing and ride-sharing platform built around convenience, safety and efficiency for riders and drivers. Riders offer their own fare, drivers keep 100% of what they earn, and any trip can be streamed live.</p>
            <p><b className="prose-strong">Our promise:</b> every journey with Sabi Ride should feel safe, fair and easy, whether you're riding across town, sending a package or driving to earn.</p>
          </div>
        </div>
      </section>

      <section className="section section-night">
        <div className="wrap">
          <span className="kicker kicker-cyan">Our mission</span>
          <p className="mission">To offer unparalleled transportation services that exceed our customers' expectations, combining innovative technology with exceptional service.</p>
          <Stats className="stats stats-flush" />
        </div>
      </section>

      <section className="section section-paper">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">What we stand for</span>
            <h2 className="h2">Four values.</h2>
          </div>
          <div className="value-grid">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <article className="value-card" key={title}>
                <span className="icon-chip"><Icon /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap audience-grid">
          <article className="audience-card">
            <span className="kicker">For riders</span>
            <h3>Move on your terms.</h3>
            <ul className="audience-list">{FOR_RIDERS.map((t) => <li key={t}><span className="tick"><CheckIcon /></span>{t}</li>)}</ul>
            <Link to="/how-it-works" className="text-link">How it works <ArrowIcon /></Link>
          </article>
          <article className="audience-card audience-dark">
            <span className="kicker kicker-cyan">For drivers</span>
            <h3>Drive more, earn more.</h3>
            <ul className="audience-list">{FOR_DRIVERS.map((t) => <li key={t}><span className="tick"><CheckIcon /></span>{t}</li>)}</ul>
            <Link to="/drive" className="text-link text-link-cyan">Drive with us <ArrowIcon /></Link>
          </article>
        </div>
      </section>

      <section className="section section-paper" id="contact">
        <div className="wrap split">
          <div>
            <span className="kicker">Contact</span>
            <h2 className="h2">Talk to us.</h2>
            <p className="lede lede-gap">Questions about a trip, partnerships or press? Reach the team directly.</p>
          </div>
          <div className="contact-list">
            <a href={`mailto:${CONTACT.email}`}><span className="icon-chip"><MailIcon /></span><div><small>Email</small><b>{CONTACT.email}</b></div></a>
            <a href={CONTACT.phoneHref}><span className="icon-chip"><PhoneIcon /></span><div><small>Phone</small><b>{CONTACT.phone}</b></div></a>
            <div><span className="icon-chip"><PinIcon /></span><div><small>Office</small><b>{CONTACT.city}</b></div></div>
          </div>
        </div>
      </section>

      <FinalCta showStats={false} />
    </>
  );
}
