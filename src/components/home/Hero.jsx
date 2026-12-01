import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { StoreButtons } from '../StoreButtons.jsx';
import TopCar from '../TopCar.jsx';
import { animateNumber, fmt, prefersReducedMotion, useInView, useLoop } from '../../lib/motion.js';
import { driveBetween, easeInOut, placeAlong } from '../../lib/drive.js';

/*
 * The driver's whole drive, with rounded corners so the car turns smoothly:
 * it enters from the left edge, picks the rider up at (80,360), then follows the trip.
 * Everything stays above the bottom sheet and below the search box.
 */
const PICKUP = { x: 80, y: 360 };
const DROPOFF = { x: 240, y: 175 };
const DRIVE = 'M-24 360 H156 Q170 360 170 346 V254 Q170 240 184 240 H226 Q240 240 240 226 V175';
const TRIP = 'M80 360 H156 Q170 360 170 346 V254 Q170 240 184 240 H226 Q240 240 240 226 V175';
const PICKUP_DIST = 80 - -24; // straight segment, so distance is exact
const TRIP_MINUTES = 7;

const DESTINATION = 'Jabi Lake Mall';
const STEPS = [
  { k: 0, label: 'Set your trip' },
  { k: 1, label: 'Offer your fare' },
  { k: 3, label: 'Driver accepts' },
  { k: 4, label: 'Stream it live' },
];

export function HeroMap({ children }) {
  return (
    <svg width="300" height="640" viewBox="0 0 300 640">
      <g className="blocks"><rect x="20" y="40" width="90" height="120" rx="10" /><rect x="130" y="40" width="150" height="80" rx="10" /><rect x="190" y="250" width="100" height="90" rx="10" /><rect x="20" y="380" width="120" height="70" rx="10" /><rect x="190" y="380" width="100" height="160" rx="10" /><rect x="20" y="480" width="120" height="70" rx="10" /></g>
      <g className="parks"><rect x="130" y="140" width="70" height="90" rx="12" /><rect x="20" y="180" width="90" height="70" rx="12" /></g>
      <g className="roads"><path d="M0 240 H300 M0 360 H300 M120 0 V640 M170 0 V640 M0 470 H300" strokeWidth="12" /><path d="M60 0 V640 M240 0 V640 M0 130 H300 M0 565 H300" strokeWidth="6" /></g>
      <g fontFamily="Lato" fontSize="9.5" fontWeight="700" fill="#7A93A6" letterSpacing=".4"><text x="196" y="258">Ahmadu Bello</text><text x="12" y="354">Aminu Kano Cres.</text><text x="146" y="186" fill="#3E8E5C">Jabi Park</text><text x="24" y="425">WUSE 2</text><text x="200" y="100">JABI</text></g>
      {children}
    </svg>
  );
}

export default function Hero() {
  const phoneRef = useRef(null);
  const driveRef = useRef(null);
  const trailRef = useRef(null);
  const carRef = useRef(null);
  const progressRef = useRef(null);
  const geo = useRef({ drive: 1, trip: 1 });

  const visible = useInView(phoneRef);
  const [s, setS] = useState(0);
  const [typed, setTyped] = useState('');
  const [fare, setFare] = useState(1800);
  const [pressed, setPressed] = useState(false);
  const [eta, setEta] = useState(TRIP_MINUTES);
  const [stars, setStars] = useState(0);

  /** Put the car at `dist` along the drive and draw the trail up to it. */
  const placeCar = useCallback((dist) => {
    if (!driveRef.current || !carRef.current) return;
    const d = placeAlong(driveRef.current, carRef.current, dist);
    const trip = geo.current.trip;
    const done = Math.max(0, Math.min(trip, d - PICKUP_DIST));
    if (trailRef.current) trailRef.current.style.strokeDashoffset = String(trip - done);
    if (progressRef.current) progressRef.current.style.transform = `scaleX(${done / trip})`;
  }, []);

  useLayoutEffect(() => {
    geo.current = {
      drive: driveRef.current.getTotalLength(),
      trip: trailRef.current.getTotalLength(),
    };
    trailRef.current.style.strokeDasharray = String(geo.current.trip);
    placeCar(0);
  }, [placeCar]);

  const drive = useCallback(
    (from, to, ms, signal, onTick) => driveBetween(from, to, ms, signal, placeCar, onTick),
    [placeCar],
  );

  useLoop(visible, async (sleep, signal) => {
    const reduce = prefersReducedMotion();
    // 0: type destination; the driver's car waits nearby
    setS(0); setTyped(''); setStars(0); setEta(TRIP_MINUTES); placeCar(0);
    await sleep(700);
    for (let i = 1; i <= DESTINATION.length; i++) {
      setTyped(DESTINATION.slice(0, i));
      await sleep(reduce ? 0 : 70);
    }
    await sleep(500);
    // 1: offer a fare
    setS(1); setFare(1800);
    await sleep(900);
    animateNumber(1800, 2500, 900, setFare, signal);
    await sleep(1500);
    setPressed(true); await sleep(220); setPressed(false);
    // 2: searching
    setS(2); await sleep(2200);
    // 3: accepted; the car drives to the pickup
    setS(3);
    await drive(0, PICKUP_DIST, 1700, signal);
    await sleep(700);
    // 4: on trip, streaming live; trail and progress follow the car
    setS(4);
    let lastEta = TRIP_MINUTES;
    await drive(PICKUP_DIST, geo.current.drive, 5600, signal, (t) => {
      const next = Math.max(0, Math.ceil(TRIP_MINUTES * (1 - easeInOut(t))));
      if (next !== lastEta) { lastEta = next; setEta(next); }
    });
    // 5: arrived; rating fills in
    setS(5);
    await sleep(600);
    for (let i = 1; i <= 5; i++) { setStars(i); await sleep(160); }
    await sleep(2600);
  });

  const panel = Math.min(s, 5);
  const stepClass = (k) => {
    const searching = s === 2 && k === 1;
    if (k === s || searching) return 'on';
    if (k < s) return 'done';
    return undefined;
  };

  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <h1 className="h-display" aria-label="Anywhere wey you dey go, we sabi am.">
            <span className="ln"><span>Anywhere wey</span></span>
            <span className="ln"><span>you dey go,</span></span>
            <span className="ln"><span>we sabi am.</span></span>
          </h1>
          <p className="lede">Name your own fare, ride with drivers we've verified, and stream the trip live to the people who care. Rides, dispatch, group and shared trips in one app.</p>
          <StoreButtons />
          <ol className="hero-steps" aria-label="A Sabi trip">
            {STEPS.map((st, i) => (
              <li key={st.k} className={stepClass(st.k)}><i>{i + 1}</i>{st.label}</li>
            ))}
          </ol>
        </div>

        <div className="hero-phone-wrap" aria-hidden="true">
          <div className="phone" ref={phoneRef} data-s={s}>
            <div className="screen">
              <div className="map">
                <HeroMap>
                  <path className="route-bg" d={TRIP} />
                  <path className="route-preview" d={TRIP} />
                  <path className="route-trail" ref={trailRef} d={TRIP} />
                  <path ref={driveRef} d={DRIVE} fill="none" stroke="none" />
                </HeroMap>
                <TopCar className="traffic traffic-h" color="#7FA3BA" />
                <TopCar className="traffic traffic-v" color="#9BB5C6" />
                <TopCar className="traffic traffic-h2" color="#8FAFC3" />
                <div className="pulse" style={{ left: PICKUP.x, top: PICKUP.y }} />
                <div className="pin-a" style={{ left: PICKUP.x, top: PICKUP.y }} />
                <div className="pin-b" style={{ left: DROPOFF.x, top: DROPOFF.y }} />
                <TopCar ref={carRef} className="hero-car" lights />
              </div>
              <div className="h-search">
                <div className="r"><span className="d" style={{ background: 'var(--navy)' }} /><span style={{ color: 'var(--mute)' }}>Wuse 2, Abuja</span></div>
                <div className="r"><span className="d" style={{ background: 'var(--blue)' }} /><span className="typed">{typed}</span></div>
              </div>
              <div className="h-live"><i />LIVE</div>
              <div className="h-watch">Mum and Tunde watching</div>
              <div className="h-sheet">
                <div className={`panel${panel === 0 ? ' on' : ''}`}>
                  <h5>Where are you going?</h5><p>Type a destination to see your route.</p>
                </div>
                <div className={`panel${panel === 1 ? ' on' : ''}`}>
                  <h5>Offer your fare</h5><p>Name a price that works for you.</p>
                  <div className="fare">₦<span>{fmt(fare)}</span></div>
                  <span className={`app-btn${pressed ? ' pressed' : ''}`}>Find a driver</span>
                </div>
                <div className={`panel${panel === 2 ? ' on' : ''}`}>
                  <h5>Finding a driver near you</h5><p>Sending your ₦2,500 offer to verified drivers.</p>
                  <div className="loadbar"><i /></div>
                  <div className="mini-avs"><span /><span /><span /><span /></div>
                </div>
                <div className={`panel${panel === 3 ? ' on' : ''}`}>
                  <span className="tag-ok">Offer accepted</span>
                  <div className="drv"><div className="ph">M</div><div><b>Musa A. ★ 4.9</b><small>Toyota Corolla, ABJ 412 KL</small></div></div>
                  <div className="okrow"><span>Musa is on the way</span><b>₦2,500</b></div>
                </div>
                <div className={`panel${panel === 4 ? ' on' : ''}`}>
                  <div className="trip-head"><h5>To {DESTINATION}</h5><b>{eta} min</b></div>
                  <p>Streaming live to Mum and Tunde</p>
                  <div className="trip-bar"><i ref={progressRef} /></div>
                  <div className="trip-ends"><span>Wuse 2</span><span>Jabi</span></div>
                </div>
                <div className={`panel${panel === 5 ? ' on' : ''}`}>
                  <span className="tag-ok">You've arrived</span>
                  <h5 className="arrived-h">How was your ride with Musa?</h5>
                  <div className="rate-stars">
                    {[1, 2, 3, 4, 5].map((n) => <span key={n} className={n <= stars ? 'on' : undefined}>★</span>)}
                  </div>
                  <div className="okrow"><span>Paid</span><b>₦2,500</b></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
