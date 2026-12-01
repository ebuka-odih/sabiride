import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import TopCar from '../TopCar.jsx';
import { driveBetween, placeAlong } from '../../lib/drive.js';
import { ArrowIcon, CardIcon, ClockIcon, NairaIcon, PinIcon, ShieldIcon, StarIcon, TrendIcon, VideoIcon } from '../Icons.jsx';
import { QrDownload, StoreButtons } from '../StoreButtons.jsx';
import { fmt, rangePct, useCountUp, useInView, useLoop } from '../../lib/motion.js';
import { DAILY_FEE, DRIVER_DOCS, STATS } from '../../lib/site.js';

/* ---------- Trust band ---------- */

/** A road under the band; the car drives across as the band scrolls through the viewport. */
function BandRoad() {
  const roadRef = useRef(null);
  const carRef = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const road = roadRef.current;
      if (!road || !carRef.current) return;
      const r = road.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, 1 - (r.top + r.height) / (window.innerHeight + r.height)));
      carRef.current.style.transform = `translate(${-40 + p * (road.clientWidth + 80)}px, -50%)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="band-road" ref={roadRef} aria-hidden="true">
      <TopCar ref={carRef} className="band-car" color="var(--blue)" lights />
    </div>
  );
}

export function Band() {
  return (
    <div className="band">
      <div className="wrap">
        <Link to="/safety"><ShieldIcon />Every driver checked with NIN and licence</Link>
        <Link to="/safety#live"><VideoIcon />Live-stream any trip</Link>
        <Link to="/how-it-works"><NairaIcon />You set the fare</Link>
        <Link to="/about"><PinIcon />Made in Abuja</Link>
      </div>
      <div className="wrap"><BandRoad /></div>
    </div>
  );
}

/* ---------- Journey ---------- */
export const JOURNEY_STEPS = [
  { title: 'Set your trip', text: 'Enter your pickup point and destination in the app.' },
  { title: 'Offer your fare', text: 'Name a price that works for you and send your request.' },
  { title: 'Meet your driver', text: 'A verified Sabi driver accepts and comes to pick you up.' },
  { title: 'Ride and stream', text: 'Stream the trip live if you like, then rate your driver.' },
];

export function Journey({
  steps = JOURNEY_STEPS,
  title = 'From your door to theirs in four steps.',
  lede = "No surge surprises. You see the route, you set the price, and you know who's driving before they arrive.",
  id = 'journey',
  more,
}) {
  const ref = useRef(null);
  const seen = useInView(ref, { threshold: 0.35, once: true });
  return (
    <section className={`journey${seen ? ' in' : ''}`} id={id} ref={ref}>
      <div className="wrap">
        <div className="jhead">
          <h2 className="h2">{title}</h2>
          <div>
            <p className="lede">{lede}</p>
            {more && <Link to={more.to} className="text-link section-more">{more.label} <ArrowIcon /></Link>}
          </div>
        </div>
        <div className={`jtrack jtrack-${steps.length}`}>
          <div className="jline"><i /><TopCar className="jcar" color="var(--blue)" lights /></div>
          {steps.map((s, i) => (
            <div className="jstep" key={s.title}><div className="n">{i + 1}</div><h3>{s.title}</h3><p>{s.text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Safety ---------- */
export function Safety({ more }) {
  const [imgOk, setImgOk] = useState(true);
  return (
    <section className="safety" id="safety">
      <div className="wrap sgrid">
        <div className="sphoto">
          {imgOk && (
            <img src="https://www.sabiride.net/images/sections/car_driver.webp" alt="A Sabi Ride driver on a trip" loading="lazy" onError={() => setImgOk(false)} />
          )}
          <div className="rec"><i />LIVE</div>
          <div className="card">
            <small>Your driver</small><b>Verified before the first trip</b>
            <div className="docs">{DRIVER_DOCS.map((d) => <span key={d}>{d}</span>)}</div>
          </div>
        </div>
        <div>
          <span className="kicker">Safety</span>
          <h2 className="h2">Safety you<br />can see.</h2>
          <p className="lede lede-gap">Safety isn't an add-on at Sabi Ride. It's built into every trip, for riders and drivers.</p>
          <div className="slist">
            <div><VideoIcon w={1.8} /><div><h3>Live trip streaming</h3><p>Share a live view of your ride with people you trust.</p></div></div>
            <div><ShieldIcon w={1.8} /><div><h3>Verified drivers</h3><p>Licence, NIN and vehicle documents are checked before anyone drives.</p></div></div>
            <div><StarIcon w={1.8} /><div><h3>Ratings both ways</h3><p>Riders and drivers rate each other after every trip.</p></div></div>
          </div>
          {more && <Link to={more.to} className="text-link section-more">{more.label} <ArrowIcon /></Link>}
        </div>
      </div>
    </section>
  );
}

/* ---------- Earnings calculator ---------- */
const CALC_MAX = 80000;

export function EarningsCalc() {
  const [daily, setDaily] = useState(25000);
  const other = daily * 0.75;
  const sabi = Math.max(0, daily - DAILY_FEE);
  const monthly = Math.max(0, (sabi - other) * 30);
  return (
    <div className="calc">
      <h3>See what you keep</h3>
      <p className="note">Set your usual daily fares. We compare Sabi's ₦{fmt(DAILY_FEE)} daily fee with an app that takes 25% commission.</p>
      <label htmlFor="earn"><span>Daily fares</span><b>₦{fmt(daily)}</b></label>
      <input
        type="range" id="earn" min="5000" max={CALC_MAX} step="1000" value={daily}
        onChange={(e) => setDaily(+e.target.value)}
        style={{ '--p': rangePct(daily, 5000, CALC_MAX) }}
      />
      <div className="cmp">
        <div>
          <small><span>With 25% commission</span><b>₦{fmt(other)}</b></small>
          <div className="t"><i className="bar-other" style={{ width: `${(other / CALC_MAX) * 100}%` }} /></div>
        </div>
        <div>
          <small><span>With Sabi Ride</span><b>₦{fmt(sabi)}</b></small>
          <div className="t"><i className="bar-sabi" style={{ width: `${(sabi / CALC_MAX) * 100}%` }} /></div>
        </div>
      </div>
      <div className="extra"><div><small>Extra you keep each month</small><b>₦{fmt(monthly)}</b></div><small>Based on 30 working days</small></div>
    </div>
  );
}

/* ---------- Drive or deliver ---------- */
const ROLES = {
  driver: { cta: 'Apply to drive', h: 'More trips, more money', p: 'Requests come in all day, so you stand to get more trips.' },
  dispatch: { cta: 'Apply to deliver', h: 'Deliveries all day', p: 'Packages move across the city from morning to night, so you stay busy.' },
};

export function DriveSection({ id = 'drive', showLink = true }) {
  const [role, setRole] = useState('driver');
  const r = ROLES[role];
  return (
    <section className="drive" id={id}>
      <div className="wrap dgrid">
        <div>
          <span className="kicker">Drive or deliver</span>
          <h2 className="h2">As you sabi drive,<br />you go sabi earn.</h2>
          <div className="seg" role="group" aria-label="Choose role">
            <button type="button" className={role === 'driver' ? 'on' : undefined} aria-pressed={role === 'driver'} onClick={() => setRole('driver')}>Driver</button>
            <button type="button" className={role === 'dispatch' ? 'on' : undefined} aria-pressed={role === 'dispatch'} onClick={() => setRole('dispatch')}>Dispatch rider</button>
          </div>
          <div className="perks">
            <div><TrendIcon /><div><h4>{r.h}</h4><p>{r.p}</p></div></div>
            <div><ClockIcon /><div><h4>Your schedule</h4><p>Go online and offline whenever you want.</p></div></div>
            <div><CardIcon /><div><h4>Paid daily</h4><p>No waiting for a weekly or monthly payout.</p></div></div>
          </div>
          <div className="drive-actions">
            <Link to={`/signup?role=${role}`} className="btn btn-blue">{r.cta}</Link>
            {showLink && <Link to="/drive" className="text-link">Requirements and FAQs</Link>}
          </div>
        </div>
        <EarningsCalc />
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
export const HOME_FAQ = [
  { q: 'How does offering my own fare work?', a: 'Enter your pickup and destination, then name the price you want to pay. Your offer goes to verified drivers nearby, and one who accepts comes to pick you up. You see the driver and the agreed fare before the trip starts.' },
  { q: 'How do I live-stream my trip?', a: 'Start a stream from the trip screen and share it with the people you trust. They can watch the ride live until you arrive. Drivers can stream too.' },
  { q: 'How are drivers verified?', a: "Before anyone drives with Sabi Ride we check their driver's licence, NIN, vehicle licence, roadworthiness and proof of ownership. Riders and drivers also rate each other after every trip." },
  { q: 'Can I share a ride or book for a group?', a: 'Yes. Shared rides let you split the fare with another rider going your way, and group rides move friends and family together in one booking.' },
  { q: 'How much do drivers pay?', a: `No commission. Drivers pay a small daily fee, from ₦${fmt(DAILY_FEE)}, keep everything they earn from fares, and get paid out daily.` },
];

export function Faq({ items = HOME_FAQ, title = <>Questions,<br />answered.</>, id = 'faq', white = false }) {
  return (
    <section className={`faq${white ? ' faq-white' : ''}`} id={id}>
      <div className="wrap fqgrid">
        <h2 className="h2">{title}</h2>
        <div className="fqlist">
          {items.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
          <p className="faq-more">Still have a question? <Link to="/about#contact">Contact the team</Link></p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Stats ---------- */
function Stat({ value, label }) {
  const [ref, n] = useCountUp(value);
  return <div><b ref={ref}>{fmt(n)}</b><span>{label}</span></div>;
}

export function Stats({ className = 'stats' }) {
  return <div className={className}>{STATS.map((s) => <Stat key={s.label} {...s} />)}</div>;
}

/* ---------- Final CTA ---------- */
const ARRIVE_DRIVE = 'M240 112 V226 Q240 240 226 240 H134 Q120 240 120 254 V280';

export function FinalCta({ showStats = true }) {
  const arrivePathRef = useRef(null);
  const arriveCarRef = useRef(null);
  const phoneVisible = useInView(arrivePathRef);

  useLayoutEffect(() => {
    placeAlong(arrivePathRef.current, arriveCarRef.current, 0);
  }, []);

  useLoop(phoneVisible, async (wait, signal) => {
    const path = arrivePathRef.current;
    const car = arriveCarRef.current;
    const total = path.getTotalLength();
    car.style.opacity = '1';
    placeAlong(path, car, 0);
    await wait(500);
    await driveBetween(0, total, 4200, signal, (d) => placeAlong(path, car, d));
    await wait(2200);
    car.style.opacity = '0';
    await wait(500);
  });

  return (
    <section className={`final${showStats ? '' : ' final-short'}`} id="get">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <h2 className="h-display">Your ride is<br />waiting.</h2>
            <p className="lede">Download Sabi Ride, offer your fare and get moving across Abuja and beyond.</p>
            <StoreButtons className="hero-actions static" />
            <QrDownload />
          </div>
          <div className="fphones" aria-hidden="true">
            <div className="phone arrive">
              <div className="screen">
                <div className="map">
                  <svg width="300" height="640" viewBox="0 0 300 640">
                    <g className="blocks"><rect x="20" y="40" width="90" height="120" rx="10" /><rect x="130" y="40" width="150" height="80" rx="10" /><rect x="190" y="250" width="100" height="90" rx="10" /><rect x="20" y="260" width="90" height="80" rx="10" /></g>
                    <g className="parks"><rect x="130" y="140" width="70" height="90" rx="12" /></g>
                    <g className="roads"><path d="M0 240 H300 M0 360 H300 M120 0 V640 M170 0 V640" strokeWidth="12" /><path d="M60 0 V640 M240 0 V640 M0 130 H300" strokeWidth="6" /></g>
                    <path className="route-bg" d="M240 130 V240 H120 V300" />
                    <path d="M240 130 V240 H120 V300" fill="none" stroke="var(--blue)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                    <path ref={arrivePathRef} d={ARRIVE_DRIVE} fill="none" stroke="none" />
                  </svg>
                  <div className="pulse" style={{ left: 120, top: 300 }} />
                  <div className="pin-a" style={{ left: 120, top: 300 }} />
                  <TopCar ref={arriveCarRef} className="arrive-car" lights />
                </div>
                <div className="h-sheet arrive-sheet">
                  <div className="panel on">
                    <div className="arr-eta"><h5>Musa is arriving</h5><b>1 min</b></div>
                    <p>Toyota Corolla, silver</p>
                    <div className="arr-plate"><b>ABJ 412 KL</b><small>Pickup PIN 4821</small></div>
                    <div className="arr-actions"><span>Share trip</span><span>Call driver</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {showStats && <Stats />}
      </div>
    </section>
  );
}
