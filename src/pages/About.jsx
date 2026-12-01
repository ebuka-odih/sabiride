import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { FinalCta, Stats } from '../components/home/Sections.jsx';
import { ArrowIcon, MailIcon, NairaIcon, PhoneIcon, PinIcon, ShieldIcon, StarIcon } from '../components/Icons.jsx';
import { usePageTitle } from '../components/Layout.jsx';
import { CONTACT } from '../lib/site.js';

const VALUES = [
  { icon: NairaIcon, title: 'Fair on both sides', text: 'Riders name their fare. Drivers keep all of it and pay a small daily fee instead of a cut of every trip.' },
  { icon: ShieldIcon, title: 'Safety you can see', text: 'Every driver is checked before their first trip, and any ride can be streamed live to the people you trust.' },
  { icon: StarIcon, title: 'Respect, both ways', text: 'Riders and drivers rate each other after every trip, so good behaviour is noticed on both sides of the car.' },
  { icon: PinIcon, title: 'Built here', text: 'Sabi Ride is made in Abuja by people who use these roads every day.' },
];

export default function About() {
  usePageTitle('About us');
  return (
    <>
      <PageHero
        kicker="About Sabi Ride"
        title={<>Made in Abuja,<br />for how Nigeria moves.</>}
        lede="We built Sabi Ride so getting around feels fair, safe and simple: you set the price, you know your driver, and the people who care can ride along."
      />

      <section className="section">
        <div className="wrap split">
          <div>
            <span className="kicker">Why we exist</span>
            <h2 className="h2">Anywhere wey you dey go, we sabi am.</h2>
          </div>
          <div className="prose">
            <p>Most ride apps decide the price for you and take a large share from the driver. We think both sides deserve better.</p>
            <p>On Sabi Ride, riders offer the fare they want to pay and drivers choose the trips that work for them. Drivers keep every naira of the fare, pay a small daily fee, and get paid out daily.</p>
            <p>Safety is part of every trip, not an extra. Drivers are verified with their licence, NIN and vehicle documents before they drive, and any ride can be streamed live.</p>
          </div>
        </div>
      </section>

      <section className="section section-paper">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">What we stand for</span>
            <h2 className="h2">Four promises.</h2>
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

      <section className="section section-night">
        <div className="wrap">
          <span className="kicker kicker-cyan">Sabi Ride so far</span>
          <h2 className="h2">Growing one trip at a time.</h2>
          <Stats className="stats stats-flush" />
        </div>
      </section>

      <section className="section" id="contact">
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
            <Link to="/drive" className="text-link">Want to drive with us? <ArrowIcon /></Link>
          </div>
        </div>
      </section>

      <FinalCta showStats={false} />
    </>
  );
}
