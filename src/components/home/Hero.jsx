import { useRef, useState } from 'react';
import { StoreButtons } from '../StoreButtons.jsx';
import { CarIcon } from '../Icons.jsx';
import { animateNumber, fmt, prefersReducedMotion, useInView, useLoop } from '../../lib/motion.js';

const ROUTE = 'M60 470 V360 H170 V240 H240 V130';
const DESTINATION = 'Jabi Lake Mall';
const STEPS = [
  { k: 0, label: 'Set your trip' },
  { k: 1, label: 'Offer your fare' },
  { k: 3, label: 'Driver accepts' },
  { k: 4, label: 'Stream it live' },
];

export function HeroMap() {
  return (
    <svg width="300" height="640" viewBox="0 0 300 640">
      <g className="blocks"><rect x="20" y="40" width="90" height="120" rx="10" /><rect x="130" y="40" width="150" height="80" rx="10" /><rect x="190" y="250" width="100" height="90" rx="10" /><rect x="20" y="380" width="120" height="70" rx="10" /><rect x="190" y="380" width="100" height="160" rx="10" /><rect x="20" y="480" width="120" height="70" rx="10" /></g>
      <g className="parks"><rect x="130" y="140" width="70" height="90" rx="12" /><rect x="20" y="180" width="90" height="70" rx="12" /></g>
      <g className="roads"><path d="M0 240 H300 M0 360 H300 M120 0 V640 M170 0 V640 M0 470 H300" strokeWidth="12" /><path d="M60 0 V640 M240 0 V640 M0 130 H300 M0 565 H300" strokeWidth="6" /></g>
      <g fontFamily="Lato" fontSize="9.5" fontWeight="700" fill="#7A93A6" letterSpacing=".4"><text x="196" y="258">Ahmadu Bello</text><text x="12" y="354">Aminu Kano Cres.</text><text x="146" y="186" fill="#3E8E5C">Jabi Park</text><text x="24" y="425">WUSE 2</text><text x="200" y="100">JABI</text></g>
      <path className="route-bg" d={ROUTE} />
      <path className="route" d={ROUTE} />
    </svg>
  );
}

export default function Hero() {
  const phoneRef = useRef(null);
  const visible = useInView(phoneRef);
  const [s, setS] = useState(0);
  const [typed, setTyped] = useState('');
  const [fare, setFare] = useState(1800);
  const [pressed, setPressed] = useState(false);
  const [carMoving, setCarMoving] = useState(false);

  useLoop(visible, async (sleep, signal) => {
    const reduce = prefersReducedMotion();
    // 0: type destination
    setS(0); setTyped(''); setCarMoving(false);
    await sleep(700);
    for (let i = 1; i <= DESTINATION.length; i++) {
      setTyped(DESTINATION.slice(0, i));
      await sleep(reduce ? 0 : 70);
    }
    await sleep(500);
    // 1: offer fare
    setS(1); setFare(1800);
    await sleep(900);
    animateNumber(1800, 2500, 900, setFare, signal);
    await sleep(1500);
    setPressed(true); await sleep(220); setPressed(false);
    // 2: searching
    setS(2); await sleep(2300);
    // 3: accepted, car drives
    setS(3); await sleep(300);
    setCarMoving(true);
    await sleep(1800);
    // 4: live
    setS(4); await sleep(4200);
  });

  const panel = s >= 3 ? 3 : s;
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
                <HeroMap />
                <div className="pulse" style={{ left: 60, top: 470 }} />
                <div className="pin-a" style={{ left: 60, top: 470 }} />
                <div className="pin-b" style={{ left: 240, top: 130 }} />
                <div
                  className="car-dot"
                  style={{
                    offsetPath: `path('${ROUTE}')`,
                    offsetRotate: '0deg',
                    offsetDistance: carMoving ? '100%' : '0%',
                    transition: carMoving && !prefersReducedMotion()
                      ? 'offset-distance 5.5s cubic-bezier(.45,.05,.4,1), opacity .4s'
                      : 'opacity .4s',
                  }}
                >
                  <CarIcon />
                </div>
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
                  <div className="okrow"><span>Arriving in 3 min</span><b>₦2,500</b></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
