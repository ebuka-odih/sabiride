import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { FinalCta } from '../components/home/Sections.jsx';
import {
  ArrowIcon, BoltIcon, CarSimpleIcon, ChartIcon, ChatIcon, CheckIcon, NairaIcon, PlugIcon,
  RouteIcon, ShieldIcon, SparkIcon, WalletIcon, WrenchIcon,
} from '../components/Icons.jsx';
import { usePageTitle } from '../components/Layout.jsx';
import { CashIllustration, ChargingIllustration, EvFleetIllustration, MaintenanceIllustration, RideIllustration } from '../components/Illustrations.jsx';
import { animateNumber, fmt, useInView, useLoop } from '../lib/motion.js';
import { driveBetween, placeAlongSvg } from '../lib/drive.js';

/*
 * Products, statuses and roadmap follow sabiride.net/products.
 * The AI section is our own framing: every item is labelled "Roadmap" because
 * none of it is live in the app today.
 */
const SABI_CASH_URL = 'https://sabicash.sabiride.net';

const PRODUCTS = [
  { id: 'sabi-ride', icon: CarSimpleIcon, name: 'Sabi Ride', status: 'Live', tone: 'live', text: 'Rides, ride sharing, group rides and dispatch, available today in the Sabi Ride app.', cta: { label: 'Explore our services', to: '/services' } },
  { id: 'sabi-cash', icon: WalletIcon, name: 'Sabi Cash', status: 'In development', tone: 'dev', text: 'Digital payments and Web3 financial infrastructure for the mobility economy.', cta: { label: 'Visit Sabi Cash', href: SABI_CASH_URL } },
  { id: 'sabi-invest', icon: ChartIcon, name: 'Sabi Invest', status: 'Coming soon', tone: 'soon', text: 'Investment opportunities in mobility assets, launching as part of Sabi Cash.', cta: { label: 'Learn more', to: '/products#invest' } },
];

const ROADMAP = [
  { title: 'Ride-hailing and shared mobility', status: 'Live', tone: 'live', Illo: RideIllustration, text: 'Rides, ride sharing, group rides and dispatch, available today in the app.' },
  { title: 'Electric mobility', status: 'Roadmap', tone: 'soon', Illo: EvFleetIllustration, text: 'EV fleets that lower running costs for drivers and make our cities cleaner.' },
  { title: 'Charging infrastructure', status: 'Roadmap', tone: 'soon', Illo: ChargingIllustration, text: 'Charging stations for the EV fleet across the cities we serve.' },
  { title: 'EV maintenance and training', status: 'Roadmap', tone: 'soon', Illo: MaintenanceIllustration, text: 'Maintenance hubs and technical training to keep electric fleets on the road.' },
];

const AI_USES = [
  { icon: NairaIcon, area: 'Sabi Ride', title: 'Fair-fare guidance', text: 'Suggest a fare range based on distance, time and recent trips, so riders make offers drivers accept and drivers see fair prices.' },
  { icon: ShieldIcon, area: 'Safety', title: 'Smarter trip safety', text: 'Spot unusual stops or route changes on a live trip and prompt the rider, driver and support team to check in.' },
  { icon: RouteIcon, area: 'Dispatch', title: 'Route and demand planning', text: 'Group nearby deliveries, plan efficient routes and show drivers where requests are likely to come from next.' },
  { icon: WalletIcon, area: 'Sabi Cash', title: 'Fraud protection', text: 'Flag suspicious payments and settlements early, keeping wallets safe for riders, drivers and operators.' },
  { icon: WrenchIcon, area: 'Electric fleet', title: 'Predictive maintenance', text: 'Forecast when vehicles need servicing, to cut downtime and running costs for fleet owners and drivers.' },
  { icon: ChatIcon, area: 'Support', title: 'Help in your language', text: 'An assistant that answers common questions in English and Nigerian Pidgin, and hands off to a person when needed.' },
];

const AI_NODES = ['Riders', 'Drivers', 'Safety', 'Payments', 'EV owners', 'Support'];

/* Sabi AI for EV owners. Concept only: chargers below are illustrative, not real locations. */
const EV_FEATURES = [
  { icon: RouteIcon, title: 'Get around the city', text: 'EV-aware routes that factor in your battery, traffic and where you can charge along the way.' },
  { icon: PlugIcon, title: 'Find the nearest charger', text: 'See the closest charging stations, how far they are and how many bays are free, then get directions in one tap.' },
  { icon: BoltIcon, title: 'Know your range', text: 'Sabi AI keeps an eye on your battery, tells you how far you can go, and warns you before you run low.' },
];
const CHARGERS = [
  { name: 'Jabi charging point', km: 1.2, free: 3 },
  { name: 'Wuse 2 charging point', km: 2.8, free: 1 },
  { name: 'Garki charging point', km: 4.1, free: 5 },
];
const EV_ROUTE = 'M40 250 H118 Q130 250 130 238 V142 Q130 130 142 130 H194';

const CASH_BUILDING = [
  'Digital mobility wallets and payments',
  'Blockchain-powered transaction verification',
  'Tokenization of real-world mobility assets',
  'Mobility investment through Sabi Invest',
  'Transparent ownership and asset performance records',
];

const INVEST = [
  { icon: CarSimpleIcon, title: 'Electric vehicles', text: 'Help finance the EV fleets that power Sabi Ride trips.' },
  { icon: PlugIcon, title: 'Charging stations', text: 'Back the charging network the fleet runs on.' },
  { icon: WrenchIcon, title: 'Mobility infrastructure', text: 'Support the hubs and services that keep cities moving.' },
];

function Status({ tone, children }) {
  return <span className={`status status-${tone}`}>{children}</span>;
}

function EcosystemVisual() {
  return (
    <div className="hm hm-eco" aria-hidden="true">
      <div className="eco-ring" />
      <div className="eco-ring eco-ring-2" />
      <div className="eco-core"><b>Sabi</b><small>ecosystem</small></div>
      {PRODUCTS.map((p, i) => (
        <div key={p.id} className={`eco-node eco-node-${i}`}>
          <span className="icon-chip"><p.icon /></span>
          <div><b>{p.name}</b><Status tone={p.tone}>{p.status}</Status></div>
        </div>
      ))}
    </div>
  );
}

function AiVisual() {
  return (
    <div className="ai-viz" aria-hidden="true">
      <svg viewBox="0 0 320 320">
        {AI_NODES.map((_, i) => {
          const a = (i / AI_NODES.length) * Math.PI * 2 - Math.PI / 2;
          const x = 160 + Math.cos(a) * 118;
          const y = 160 + Math.sin(a) * 118;
          return (
            <g key={i}>
              <line x1="160" y1="160" x2={x} y2={y} className="ai-link" />
              <line x1="160" y1="160" x2={x} y2={y} className="ai-pulse" style={{ animationDelay: `${i * 0.35}s` }} />
            </g>
          );
        })}
      </svg>
      <div className="ai-core"><SparkIcon /><b>Sabi AI</b></div>
      {AI_NODES.map((n, i) => {
        const a = (i / AI_NODES.length) * Math.PI * 2 - Math.PI / 2;
        return (
          <span key={n} className="ai-node" style={{ left: `${50 + Math.cos(a) * 37}%`, top: `${50 + Math.sin(a) * 37}%` }}>{n}</span>
        );
      })}
    </div>
  );
}

function EvAiDemo() {
  const rootRef = useRef(null);
  const pathRef = useRef(null);
  const carRef = useRef(null);
  const visible = useInView(rootRef, { threshold: 0.35 });
  const [battery, setBattery] = useState(22);
  const [phase, setPhase] = useState('low'); // low | routing | driving | charging | done

  useLayoutEffect(() => { placeAlongSvg(pathRef.current, carRef.current, 0); }, []);

  useLoop(visible, async (wait, signal) => {
    const path = pathRef.current;
    const total = path.getTotalLength();
    setPhase('low'); setBattery(22); placeAlongSvg(path, carRef.current, 0);
    await wait(1800);
    setPhase('routing'); await wait(1600);
    setPhase('driving');
    await driveBetween(0, total, 3200, signal, (d) => placeAlongSvg(path, carRef.current, d), (t) => setBattery(22 - Math.round(t * 3)));
    setPhase('charging');
    await animateNumber(19, 80, 2600, (v) => setBattery(Math.round(v)), signal);
    setPhase('done'); await wait(2800);
  });

  const range = Math.round(battery * 3);
  const message = {
    low: `Battery at ${battery}%. About ${range} km of range left, not enough for your trip to Maitama.`,
    routing: 'The nearest charger is 1.2 km away with 3 free bays. Routing you there now.',
    driving: 'Heading to Jabi charging point. 4 min away.',
    charging: `Charging: ${battery}%. You can keep moving around the city at 80%.`,
    done: `Charged to ${battery}%. About ${range} km of range, enough for your trip.`,
  }[phase];

  return (
    <div className={`ev-demo ev-${phase}`} ref={rootRef} aria-hidden="true">
      <span className="ev-badge">Concept preview</span>
      <div className="ev-map">
        <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice">
          <g className="blocks"><rect x="10" y="10" width="105" height="105" rx="10" /><rect x="145" y="10" width="145" height="105" rx="10" /><rect x="10" y="145" width="105" height="90" rx="10" /><rect x="145" y="145" width="145" height="90" rx="10" /><rect x="10" y="265" width="280" height="40" rx="10" /></g>
          <g className="parks"><rect x="160" y="160" width="60" height="60" rx="12" /></g>
          <g className="roads"><path d="M0 130 H300 M0 250 H300 M130 0 V300" strokeWidth="12" /><path d="M230 0 V300" strokeWidth="6" /></g>
          <path className="ev-route" d={EV_ROUTE} />
          <path ref={pathRef} d={EV_ROUTE} fill="none" stroke="none" />
          {/* top-down car, front facing +x, centred on (0,0) so the group's transform follows the road */}
          <g ref={carRef} className="ev-car-g">
            <g transform="translate(-17 -9.5) scale(.78)">
              <path d="M44 4 L70 -6 V30 L44 20 Z" fill="url(#evBeam)" />
              <g fill="#0B1720"><rect x="7" y="0.5" width="8" height="4" rx="1.5" /><rect x="29" y="0.5" width="8" height="4" rx="1.5" /><rect x="7" y="19.5" width="8" height="4" rx="1.5" /><rect x="29" y="19.5" width="8" height="4" rx="1.5" /></g>
              <rect x="1.5" y="2.5" width="41" height="19" rx="7" fill="#0088CD" />
              <path d="M30 5.5 L35.5 7.5 V16.5 L30 18.5 Z" fill="#BFE6FA" />
              <path d="M9.5 6.5 L13 6 V18 L9.5 17.5 Z" fill="#BFE6FA" opacity=".8" />
              <rect x="40" y="4.5" width="2.5" height="4" rx="1" fill="#FDE68A" /><rect x="40" y="15.5" width="2.5" height="4" rx="1" fill="#FDE68A" />
            </g>
          </g>
          <defs><linearGradient id="evBeam"><stop offset="0" stopColor="#FDE68A" stopOpacity=".7" /><stop offset="1" stopColor="#FDE68A" stopOpacity="0" /></linearGradient></defs>
        </svg>
        <span className="ev-charger ev-c1" style={{ left: '73%', top: '43%' }}><BoltIcon /><em>1.2 km</em></span>
        <span className="ev-charger ev-c2" style={{ left: '76%', top: '86%' }}><BoltIcon /><em>2.8 km</em></span>
        <span className="ev-charger ev-c3" style={{ left: '14%', top: '14%' }}><BoltIcon /><em>4.1 km</em></span>
      </div>
      <div className="ev-ai-msg"><span className="ev-ai-icon"><SparkIcon /></span><p>{message}</p></div>
      <div className="ev-panel">
        <div className="ev-battery">
          <div className="ev-batt-top"><span>Battery</span><b>{battery}% · {fmt(range)} km</b></div>
          <div className="ev-batt-bar"><i style={{ width: `${battery}%` }} /></div>
        </div>
        <ul className="ev-list">
          {CHARGERS.map((c, i) => (
            <li key={c.name} className={i === 0 ? 'on' : undefined}>
              <span className="ev-dot"><BoltIcon /></span>
              <div><b>{c.name}</b><small>{c.km} km · {c.free} free {c.free === 1 ? 'bay' : 'bays'}</small></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Products() {
  usePageTitle('Products', 'Sabi Ride, Sabi Cash and Sabi Invest: one connected mobility ecosystem for Africa, with AI, electric fleets and digital payments on the roadmap.');
  return (
    <>
      <PageHero
        tone="night"
        kicker="Sabi Ride ecosystem"
        title={<>Moving Africa<br />forward.</>}
        lede="One connected mobility ecosystem: rides today, with payments, investment, electric fleets and AI on the way."
        media={<EcosystemVisual />}
      >
        <div className="hero-actions static">
          <a href="#ecosystem" className="btn btn-light">Explore the ecosystem</a>
          <a href="#sabi-cash-detail" className="btn btn-line">Discover Sabi Cash</a>
        </div>
      </PageHero>

      <section className="section" id="ecosystem">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Our products</span>
            <h2 className="h2">Three products. One ecosystem.</h2>
          </div>
          <div className="prod-grid">
            {PRODUCTS.map(({ id, icon: Icon, name, status, tone, text, cta }) => (
              <article className={`prod-card prod-${tone}`} key={id} id={id}>
                <div className="svc-top"><span className="icon-chip"><Icon /></span><Status tone={tone}>{status}</Status></div>
                <h3>{name}</h3>
                <p>{text}</p>
                {cta.to
                  ? <Link to={cta.to} className="text-link">{cta.label} <ArrowIcon /></Link>
                  : <a href={cta.href} target="_blank" rel="noopener noreferrer" className="text-link">{cta.label} <ArrowIcon /></a>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-paper" id="roadmap">
        <div className="wrap">
          <div className="section-head split-head">
            <div>
              <span className="kicker">Building the future of mobility</span>
              <h2 className="h2">Beyond rides.</h2>
            </div>
            <p className="lede">We're building Africa's mobility ecosystem: more affordable transport, sustainable opportunities for drivers, and an open mobility economy anyone can take part in.</p>
          </div>
          <div className="road-grid">
            {ROADMAP.map((r) => (
              <article className="road-card" key={r.title}>
                <div className="road-img"><r.Illo /><Status tone={r.tone}>{r.status}</Status></div>
                <div className="road-body"><h3>{r.title}</h3><p>{r.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-night" id="ai">
        <div className="wrap ai-grid">
          <div>
            <span className="kicker kicker-cyan">AI across the ecosystem</span>
            <h2 className="h2">Smarter trips. Safer roads.</h2>
            <p className="lede ai-lede">AI is how we plan to make every part of Sabi work better together: fairer fares, safer trips, faster deliveries and a fleet that runs for less. These are on our roadmap and will roll out as each is ready.</p>
            <Status tone="soon">Roadmap</Status>
          </div>
          <AiVisual />
        </div>
        <div className="wrap">
          <div className="ai-cards">
            {AI_USES.map(({ icon: Icon, area, title, text }) => (
              <article className="ai-card" key={title}>
                <div className="svc-top"><span className="icon-chip"><Icon /></span><span className="ai-area">{area}</span></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="ai-note">People stay in charge: AI suggestions support riders, drivers and our team, and never replace safety checks or human support.</p>
        </div>
      </section>

      <section className="section section-paper" id="ev-ai">
        <div className="wrap ev-grid">
          <div>
            <span className="kicker">Sabi AI for EV owners</span>
            <h2 className="h2">Drive electric with confidence.</h2>
            <p className="lede lede-gap">Sabi AI helps EV owners move around the city without worrying about the battery: where to go, where to charge, and how far you can get.</p>
            <div className="ev-features">
              {EV_FEATURES.map(({ icon: Icon, title, text }) => (
                <div key={title}><span className="icon-chip"><Icon /></span><div><h3>{title}</h3><p>{text}</p></div></div>
              ))}
            </div>
            <Status tone="soon">Roadmap</Status>
          </div>
          <EvAiDemo />
        </div>
      </section>

      <section className="section" id="sabi-cash-detail">
        <div className="wrap split cash-split">
          <div>
            <span className="kicker">Sabi Cash · Mobility meets Web3</span>
            <h2 className="h2">Powering the future of mobility finance.</h2>
            <p className="lede lede-gap">Sabi Cash is building a smarter financial ecosystem that connects passengers, drivers, operators and investors, using blockchain and real-world asset tokenization for transparent, verifiable ownership.</p>
            <Status tone="dev">In development</Status>
            <h3 className="list-title">What we're building</h3>
            <ul className="audience-list">{CASH_BUILDING.map((t) => <li key={t}><span className="tick"><CheckIcon /></span>{t}</li>)}</ul>
            <a href={SABI_CASH_URL} target="_blank" rel="noopener noreferrer" className="btn btn-blue">Visit Sabi Cash <ArrowIcon /></a>
          </div>
          <div className="cash-visual">
            <div className="cash-photo"><CashIllustration /></div>
            <div className="hm-card cash-wallet" aria-hidden="true">
              <small>Mobility wallet</small>
              <ul>
                <li><span className="tick"><CheckIcon /></span>Ride payments</li>
                <li><span className="tick"><CheckIcon /></span>Driver settlements</li>
                <li><span className="tick"><CheckIcon /></span>Asset records on-chain</li>
              </ul>
              <div className="cash-steps"><span>Ride</span><i /><span>Pay</span><i /><span>Verify</span><i /><span>Own</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-paper" id="invest">
        <div className="wrap">
          <div className="section-head split-head">
            <div>
              <span className="kicker">Sabi Invest</span>
              <h2 className="h2">Participate in Africa's mobility economy.</h2>
            </div>
            <p className="lede">Our long-term vision is to let individuals and institutions help finance electric vehicles, charging stations and other mobility assets, with digital ownership and performance records.</p>
          </div>
          <div className="invest-notice"><Status tone="soon">Coming soon</Status><p>Fractional investment, tokenized ownership and investor returns will launch only once the legal structures, partnerships and products are in place. Nothing on this page is an offer to invest.</p></div>
          <div className="more-grid">
            {INVEST.map(({ icon: Icon, title, text }) => (
              <div className="more-card invest-card" key={title}>
                <div className="svc-top"><span className="icon-chip"><Icon /></span><Status tone="soon">Roadmap</Status></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-cta">
        <div className="wrap">
          <div>
            <h2>Be part of what's next.</h2>
            <p>Ride, drive or deliver with Sabi Ride today.</p>
          </div>
          <Link to="/drive" className="btn btn-light">Drive with us <ArrowIcon /></Link>
        </div>
      </section>

      <FinalCta showStats={false} />
    </>
  );
}
