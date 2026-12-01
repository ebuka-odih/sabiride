import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { PayoutCard } from '../components/HeroMedia.jsx';
import { DriveSection, Faq, Journey } from '../components/home/Sections.jsx';
import { ArrowIcon, CheckIcon } from '../components/Icons.jsx';
import { usePageTitle } from '../components/Layout.jsx';
import { DAILY_FEE, DRIVER_DOCS } from '../lib/site.js';
import { fmt } from '../lib/motion.js';

/* Steps and FAQ follow sabiride.net/driver, kept consistent with the daily-fee model */
const STEPS = [
  { title: 'Sign up online', text: 'Provide a few details. It takes about 2 minutes.' },
  { title: 'Upload your documents', text: 'Upload your documents securely to speed up verification.' },
  { title: 'Get approved', text: 'We check your licence, NIN and vehicle papers before your first trip.' },
  { title: 'Go online', text: 'Accept the fares that work for you and get paid daily.' },
];

const DRIVER_FAQ = [
  { q: 'How much does it cost to drive with Sabi Ride?', a: `There is no commission on fares. Drivers pay a daily fee as low as ₦${fmt(DAILY_FEE)} and keep 100% of their earnings.` },
  { q: 'When do I get paid?', a: 'Payouts are daily, so you are not waiting for a weekly or monthly cycle.' },
  { q: 'How do I sign up?', a: 'Sign up on the website or in the app, upload your documents, and we will review your application before you start.' },
  { q: 'What vehicles can I use?', a: 'We accept various types of vehicles depending on the service. Drive with your own car, or deliver with a bike as a dispatch rider.' },
  { q: 'When are the busiest times?', a: 'Weekday mornings and evenings, plus weekends, usually bring the most requests.' },
  { q: 'Can I choose which trips I take?', a: 'Yes. Riders offer a fare and you decide which offers to accept. Go online and offline whenever you want.' },
  { q: 'How do ratings work?', a: 'Riders and drivers rate each other from 1 to 5 stars after every trip.' },
];

export default function Drive() {
  usePageTitle('Drive or deliver', 'Drive or deliver with Sabi Ride. No commission: pay a daily fee as low as ₦900, keep 100% of your earnings and get paid daily.');
  return (
    <>
      <PageHero
        media={<PayoutCard />}
        tone="night"
        kicker="Drive or deliver"
        title={<>Own your schedule.<br />Earn big as a Sabi driver.</>}
        lede={`No commission. Pay a daily fee as low as ₦${fmt(DAILY_FEE)}, keep 100% of your earnings, and get paid daily.`}
      >
        <div className="hero-actions static">
          <Link to="/signup?role=driver" className="btn btn-light">Apply to drive</Link>
          <Link to="/signup?role=dispatch" className="btn btn-line">Apply to deliver</Link>
        </div>
      </PageHero>

      <DriveSection id="earn" showLink={false} />

      <section className="section section-paper" id="requirements">
        <div className="wrap split">
          <div>
            <span className="kicker">Requirements</span>
            <h2 className="h2">What you need to start.</h2>
            <p className="lede lede-gap">We check these before anyone drives or delivers, so riders know exactly who is coming.</p>
          </div>
          <ul className="req-list">
            {DRIVER_DOCS.map((d) => (
              <li key={d}><span className="tick"><CheckIcon /></span>{d}</li>
            ))}
            <li><span className="tick"><CheckIcon /></span>A smartphone with the Sabi Ride app</li>
          </ul>
        </div>
      </section>

      <Journey
        id="steps"
        steps={STEPS}
        title="On the road in four steps."
        lede="Apply in minutes. Once your documents are checked you can start accepting trips."
      />

      <Faq items={DRIVER_FAQ} title={<>Driver<br />questions.</>} />

      <section className="band-cta">
        <div className="wrap">
          <div>
            <h2>Ready to start earning?</h2>
            <p>Apply now and we'll guide you through verification.</p>
          </div>
          <Link to="/signup?role=driver" className="btn btn-light">Apply now <ArrowIcon /></Link>
        </div>
      </section>
    </>
  );
}
