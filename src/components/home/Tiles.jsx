import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowIcon, BoxIcon, CarSimpleIcon } from '../Icons.jsx';
import { animateNumber, fmt, prefersReducedMotion, rangePct, sleep, useInView, useLoop } from '../../lib/motion.js';
import { DAILY_FEE } from '../../lib/site.js';

/* ---------- Rides at your price ---------- */
const RIDE_ROUTE = 'M66 252 V180 H180 V110 H240 V60';
const NEARBY = [
  { left: '62%', top: '55%', pick: true },
  { left: '85%', top: '85%' },
  { left: '12%', top: '20%' },
];
const AUTO_OFFERS = [3200, 1800, 2700, 4000];

export function RidesTile() {
  const ref = useRef(null);
  const visible = useInView(ref);
  const [fare, setFare] = useState(2500);
  const [st, setSt] = useState('idle');
  const [pressed, setPressed] = useState(false);
  const userUntil = useRef(0);
  const busy = useRef(false);
  const unmounted = useRef(new AbortController());
  const fareRef = useRef(fare);
  fareRef.current = fare;

  useEffect(() => {
    const ctl = unmounted.current;
    return () => ctl.abort();
  }, []);

  const runSearch = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    const signal = unmounted.current.signal;
    try {
      setPressed(true); await sleep(160, signal); setPressed(false);
      setSt('search'); await sleep(2200, signal);
      setSt('found'); await sleep(3200, signal);
      setSt('idle');
    } catch (err) {
      if (err.name !== 'AbortError') throw err;
    } finally {
      busy.current = false;
    }
  }, []);

  const offerIndex = useRef(0);
  useLoop(visible, async (wait, signal) => {
    await wait(1500);
    if (busy.current || Date.now() < userUntil.current) return;
    const to = AUTO_OFFERS[offerIndex.current++ % AUTO_OFFERS.length];
    await animateNumber(fareRef.current, to, 900, (v) => setFare(Math.round(v / 100) * 100), signal);
    await wait(700);
    if (Date.now() < userUntil.current) return;
    await runSearch();
  });

  const onRange = (e) => {
    userUntil.current = Date.now() + 12000;
    setFare(+e.target.value);
  };
  const onFind = () => {
    userUntil.current = Date.now() + 12000;
    runSearch();
  };

  return (
    <article className="tile t-rides" id="rides">
      <h3>Rides at your price</h3>
      <p className="d">Set your pickup and destination, offer a fare, and a verified driver accepts.</p>
      <div className="stage">
        <div className="rides-ui" ref={ref} data-st={st}>
          <div className="rmap">
            <svg viewBox="0 0 300 330" preserveAspectRatio="xMidYMid slice">
              <g className="blocks"><rect x="10" y="10" width="80" height="90" rx="10" /><rect x="190" y="10" width="100" height="70" rx="10" /><rect x="190" y="200" width="100" height="120" rx="10" /><rect x="10" y="200" width="80" height="50" rx="10" /></g>
              <g className="parks"><rect x="110" y="20" width="60" height="70" rx="12" /></g>
              <g className="roads"><path d="M0 110 H300 M0 180 H300 M100 0 V330 M180 0 V330" strokeWidth="12" /><path d="M0 270 H300 M240 0 V330" strokeWidth="6" /></g>
              <path className="route-bg" d={RIDE_ROUTE} />
              <path d={RIDE_ROUTE} fill="none" stroke="var(--blue)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 10" />
            </svg>
            <div className="pulse" style={{ left: '22%', top: '76%' }} />
            <div className="pin-a" style={{ left: '22%', top: '76%' }} />
            <div className="pin-b" style={{ left: '80%', top: '18%', transform: 'scale(1)' }} />
            {NEARBY.map((n, i) => (
              <div key={i} className={`near${n.pick ? ' pick' : ''}`} style={{ left: n.left, top: n.top }}><CarSimpleIcon /></div>
            ))}
          </div>
          <div className="rpanel">
            <span className="lbl">Wuse 2 to Jabi Lake Mall</span>
            <div className="rfare">₦<span>{fmt(fare)}</span></div>
            <span className="rhint">Drag to change your offer</span>
            <input
              type="range" min="1000" max="6000" step="100" value={fare}
              onChange={onRange}
              style={{ '--p': rangePct(fare, 1000, 6000) }}
              aria-label="Your fare offer in naira"
            />
            <div className="rstate" aria-live="polite">
              <div className="st-idle"><button type="button" className={`find-btn${pressed ? ' pressed' : ''}`} onClick={onFind}>Find a driver</button></div>
              <div className="st-search"><p>Finding a driver near you</p><small>Your offer is going to verified drivers nearby.</small><div className="loadbar"><i /></div></div>
              <div className="st-found"><span className="tag-ok">Offer accepted</span><div className="drv"><div className="ph">K</div><div><b>Kelechi O.</b><small>Honda Accord, ★ 4.8</small></div><div className="plate"><b>KUJ 208 AB</b><small>2 min away</small></div></div></div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---------- Live-stream ---------- */
const VIEWERS = [
  { initial: 'M', name: 'Mum', color: 'var(--blue)' },
  { initial: 'T', name: 'Tunde', color: 'var(--blue)' },
  { initial: 'A', name: 'Aisha', color: 'var(--mute)' },
];

export function LiveTile() {
  const ref = useRef(null);
  const visible = useInView(ref);
  const [sec, setSec] = useState(0);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;
    const id = setInterval(() => setSec((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, [visible]);

  useLoop(visible, async (wait) => {
    for (let i = 1; i <= VIEWERS.length; i++) { await wait(1200); setShown(i); }
    await wait(4000);
    setShown(0);
    await wait(800);
  });

  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');

  return (
    <article className="tile t-live">
      <h3>Live-stream your trip</h3>
      <p className="d">Drivers and passengers can stream the ride so the people you trust can watch along.</p>
      <div className="feed" aria-hidden="true">
        <div className="sky" />
        <div className="lights">{Array.from({ length: 16 }, (_, i) => <i key={i} />)}</div>
        <div className="road" />
        <div className="rec"><i />LIVE</div>
        <div className="viewers" ref={ref}>
          {VIEWERS.map((v, i) => (
            <div key={v.name} className={`viewer${i < shown ? ' on' : ''}`}><span style={{ background: v.color }}>{v.initial}</span>{v.name} joined</div>
          ))}
        </div>
        <div className="dash"><div><b>Garki to Gwarinpa</b><small>Driver verified, trip on route</small></div><b>{mm}:{ss}</b></div>
      </div>
    </article>
  );
}

/* ---------- Dispatch ---------- */
const DSTEPS = ['Picked up', 'On the way', 'Delivered'];

export function DispatchTile() {
  const stageRef = useRef(null);
  const visible = useInView(stageRef);
  const [geo, setGeo] = useState({ w: 300, h: 140, d: '', a: [0, 0], b: [0, 0] });
  const [step, setStep] = useState(0);
  const [moving, setMoving] = useState(false);

  useLayoutEffect(() => {
    const el = stageRef.current;
    const size = () => {
      const w = el.clientWidth;
      const h = Math.max(80, el.clientHeight - 44);
      const X = (x) => +(x / 300 * w).toFixed(1);
      const Y = (y) => +(y / 140 * h).toFixed(1);
      const d = `M${X(20)} ${Y(110)} C ${X(90)} ${Y(110)}, ${X(80)} ${Y(30)}, ${X(150)} ${Y(40)} S ${X(230)} ${Y(100)}, ${X(280)} ${Y(30)}`;
      setGeo({ w, h, d, a: [X(20), Y(110)], b: [X(280), Y(30)] });
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLoop(visible, async (wait) => {
    setStep(0); setMoving(false); await wait(60);
    setStep(1); await wait(900);
    setMoving(true); setStep(2); await wait(3700);
    setStep(3); await wait(2400);
  });

  return (
    <article className="tile t-dispatch" id="dispatch">
      <h3>Dispatch</h3>
      <p className="d">Send documents, food or parcels across town with our dispatch riders.</p>
      <div className="stage" ref={stageRef} aria-hidden="true">
        <svg className="dsvg" viewBox={`0 0 ${geo.w} ${geo.h}`}>
          <path d={geo.d} fill="none" stroke="#E2EAF0" strokeWidth="6" strokeLinecap="round" />
          <circle cx={geo.a[0]} cy={geo.a[1]} r="7" fill="var(--navy)" />
          <circle cx={geo.b[0]} cy={geo.b[1]} r="7" fill="var(--blue)" />
        </svg>
        <div
          className="pkg"
          style={{
            offsetPath: `path('${geo.d}')`,
            offsetDistance: moving ? '100%' : '0%',
            transition: moving && !prefersReducedMotion() ? 'offset-distance 3.6s cubic-bezier(.45,.05,.4,1)' : 'none',
          }}
        >
          <BoxIcon />
        </div>
        <div className="dsteps">
          {DSTEPS.map((label, i) => <span key={label} className={i < step ? 'on' : undefined}>{label}</span>)}
        </div>
      </div>
    </article>
  );
}

/* ---------- Group rides ---------- */
const SEATS = ['A', 'T', 'K', 'Z', 'B', 'O'];

export function GroupTile() {
  const ref = useRef(null);
  const visible = useInView(ref);
  const [filled, setFilled] = useState(0);
  const [ready, setReady] = useState(false);

  useLoop(visible, async (wait) => {
    setFilled(0); setReady(false); await wait(600);
    for (let i = 1; i <= SEATS.length; i++) { setFilled(i); await wait(650); }
    setReady(true); await wait(3000);
  });

  return (
    <article className="tile t-group">
      <h3>Group rides</h3>
      <p className="d">Move the whole crew together with friends and family.</p>
      <div className="stage" aria-hidden="true">
        <div className="seats" ref={ref}>
          {SEATS.map((s, i) => (
            <div key={s} className={`seat${i < filled ? ' on' : ''}`} style={{ background: i % 2 ? 'var(--blue)' : 'var(--navy)' }}>{s}</div>
          ))}
        </div>
        <div className="gcount"><span>Seats filled</span><b>{ready ? 'Ready to go' : `${filled} of ${SEATS.length}`}</b></div>
      </div>
    </article>
  );
}

/* ---------- Shared rides ---------- */
export function SharedTile() {
  const ref = useRef(null);
  const visible = useInView(ref);
  const [go, setGo] = useState(false);
  const [share, setShare] = useState(3000);

  useLoop(visible, async (wait, signal) => {
    setGo(false); setShare(3000); await wait(500);
    setGo(true); await wait(1500);
    animateNumber(3000, 1500, 1000, setShare, signal);
    await wait(4200);
  });

  return (
    <article className="tile t-shared">
      <h3>Shared rides</h3>
      <p className="d">Going the same way as someone? Share the ride and split the fare.</p>
      <div className="stage">
        <div className={`split-viz${go ? ' go' : ''}`} ref={ref} aria-hidden="true">
          <svg viewBox="0 0 300 96" preserveAspectRatio="none">
            <path className="r1" d="M10 20 C 80 20, 110 50, 170 50 H 290" />
            <path className="r2" d="M10 80 C 80 80, 110 50, 170 50 H 290" />
            <circle cx="10" cy="20" r="6" fill="var(--blue)" />
            <circle cx="10" cy="80" r="6" fill="var(--navy)" />
            <circle cx="290" cy="50" r="7" fill="var(--cyan)" stroke="var(--navy)" strokeWidth="3" />
          </svg>
          <div className="prices">
            <div><small>Riding alone</small><b className="old">₦3,000</b></div>
            <div className="new"><small>Your share</small><b>₦{fmt(share)}</b></div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---------- No commission ---------- */
const RING = 377;

export function CommissionTile() {
  const ref = useRef(null);
  const visible = useInView(ref);
  const [full, setFull] = useState(false);
  const [pct, setPct] = useState(0);
  const [fares, setFares] = useState(0);

  useLoop(visible, async (wait, signal) => {
    setFull(false); setPct(0); setFares(0);
    await wait(300);
    setFull(true);
    animateNumber(0, 100, 1600, setPct, signal);
    animateNumber(0, 28400, 1800, setFares, signal);
    await wait(6000);
  });

  return (
    <article className="tile t-comm">
      <div>
        <h3>Drivers keep every naira of the fare.</h3>
        <p className="d comm-d">No commission. Drivers pay a small daily fee from ₦{fmt(DAILY_FEE)} and get paid out daily.</p>
      </div>
      <div className="comm-viz" ref={ref} aria-hidden="true">
        <div className="ring-m">
          <svg viewBox="0 0 150 150">
            <circle cx="75" cy="75" r="60" stroke="#E2EAF0" />
            <circle
              cx="75" cy="75" r="60" stroke="var(--blue)" strokeLinecap="round" strokeDasharray={RING}
              style={{ strokeDashoffset: full ? 0 : RING, transition: full ? 'stroke-dashoffset 1.6s var(--ease)' : 'none' }}
            />
          </svg>
          <div className="v"><div><b>{fmt(pct)}%</b><small>yours to keep</small></div></div>
        </div>
        <div className="ledger">
          <div><span>Fares today</span><b>₦{fmt(fares)}</b></div>
          <div><span>Commission</span><b>₦0</b></div>
          <div><span>Daily fee</span><b>₦{fmt(DAILY_FEE)}</b></div>
          <div><span>Paid out</span><b>Today</b></div>
        </div>
      </div>
    </article>
  );
}

/* ---------- The whole bento ---------- */
export default function Moves({ id = 'moves', kicker = 'Everything in one app', title = <>Pick how you<br />want to move.</>, lede = 'Ride alone, bring the crew, split the cost or send a package. Each one below is playing just as it works in the app.', more }) {
  return (
    <section className="moves" id={id}>
      <div className="wrap">
        <div className="moves-head">
          <div><span className="kicker">{kicker}</span><h2 className="h2">{title}</h2></div>
          <div>
            <p className="lede">{lede}</p>
            {more && <Link to={more.to} className="text-link section-more">{more.label} <ArrowIcon /></Link>}
          </div>
        </div>
        <div className="bento">
          <RidesTile />
          <LiveTile />
          <DispatchTile />
          <GroupTile />
          <SharedTile />
          <CommissionTile />
        </div>
      </div>
    </section>
  );
}
