import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { DriveSection, Faq, Journey } from '../components/home/Sections.jsx';
import { ArrowIcon, CheckIcon } from '../components/Icons.jsx';
import { usePageTitle } from '../components/Layout.jsx';
import { DAILY_FEE, DRIVER_DOCS } from '../lib/site.js';
import { fmt } from '../lib/motion.js';

const STEPS = [
  { title: 'Sign up', text: 'Tell us who you are and whether you want to drive or deliver.' },
  { title: 'Upload documents', text: 'Send your licence, NIN and vehicle papers for checks.' },
  { title: 'Get verified', text: 'We review everything before your first trip.' },
  { title: 'Go online', text: 'Accept the fares that work for you and get paid daily.' },
];

const DRIVER_FAQ = [
  { q: 'How much does it cost to drive with Sabi Ride?', a: `There is no commission on fares. Drivers pay a small daily fee, from ₦${fmt(DAILY_FEE)}, and keep everything they earn.` },
  { q: 'When do I get paid?', a: 'Payouts are daily, so you are not waiting for a weekly or monthly cycle.' },
  { q: 'Can I choose which trips I take?', a: 'Yes. Riders offer a fare and you decide which offers to accept. Go online and offline whenever you want.' },
  { q: 'What do I need to deliver with a bike?', a: 'Dispatch riders go through the same checks as drivers: a valid licence, NIN and documents for the vehicle you ride.' },
  { q: 'Is my safety covered too?', a: 'Drivers can live-stream trips just like riders, and every rider is rated after each trip.' },
];

export default function Drive() {
  usePageTitle('Drive or deliver');
  return (
    <>
      <PageHero
        tone="night"
        kicker="Drive or deliver"
        title={<>Keep every naira<br />of the fare.</>}
        lede={`No commission. A small daily fee from ₦${fmt(DAILY_FEE)}, your own hours, and payouts every day.`}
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
