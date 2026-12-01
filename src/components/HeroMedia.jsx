/* Animated visuals for the right-hand side of inner-page headers. */
import { useState } from 'react';
import { CheckIcon } from './Icons.jsx';
import { fmt, useCountUp } from '../lib/motion.js';
import { DAILY_FEE, DRIVER_DOCS } from '../lib/site.js';

/** Services: the branded Sabi car drives in from the right and idles. */
export function ServicesCar() {
  return (
    <div className="hm hm-car" aria-hidden="true">
      <div className="hm-car-lines"><i /><i /><i /></div>
      <div className="hm-car-drive">
        <div className="hm-car-idle">
          <img src="/images/half.webp" alt="" width="550" height="453" />
        </div>
        <div className="hm-car-shadow" />
      </div>
      <div className="hm-chip hm-chip-a"><b>6</b> services</div>
      <div className="hm-chip hm-chip-b">Verified drivers</div>
    </div>
  );
}

/** How it works: route, offer and accepted cards slide in one after another. */
export function OfferStack() {
  return (
    <div className="hm hm-stack" aria-hidden="true">
      <div className="hm-card hm-c1">
        <small>Your trip</small>
        <div className="hm-route">
          <span><i className="dot dot-a" />Wuse 2, Abuja</span>
          <span><i className="dot dot-b" />Jabi Lake Mall</span>
        </div>
      </div>
      <div className="hm-card hm-c2">
        <small>Your offer</small>
        <b className="hm-fare">₦2,500</b>
        <span className="hm-btn">Find a driver</span>
      </div>
      <div className="hm-card hm-c3">
        <span className="tag-ok">Offer accepted</span>
        <div className="drv"><div className="ph">M</div><div><b>Musa A. ★ 4.9</b><small>Arriving in 3 min</small></div></div>
      </div>
    </div>
  );
}

/** Safety: a driver's documents tick off one by one; LIVE and viewer chips float. */
export function VerifiedCard() {
  return (
    <div className="hm hm-verify" aria-hidden="true">
      <div className="hm-card hm-vcard">
        <div className="hm-vhead">
          <div className="ph">M</div>
          <div><b>Musa A.</b><small>Toyota Corolla · ABJ 412 KL</small></div>
          <span className="tag-ok">Verified</span>
        </div>
        <ul className="hm-docs">
          {DRIVER_DOCS.map((d, i) => (
            <li key={d} style={{ '--i': i }}><span className="tick"><CheckIcon /></span>{d}</li>
          ))}
        </ul>
      </div>
      <div className="hm-chip hm-live"><i />LIVE</div>
      <div className="hm-chip hm-viewer"><span>M</span>Mum is watching</div>
    </div>
  );
}

const WEEK = [62, 48, 75, 58, 90, 100, 70];

/** Drive: today's payout counts up; the week's fares grow as bars. */
export function PayoutCard() {
  const [ref, paid] = useCountUp(24100, 1600);
  return (
    <div className="hm hm-payout" aria-hidden="true">
      <div className="hm-card hm-pcard">
        <small>Paid out today</small>
        <b className="hm-paid" ref={ref}>₦{fmt(paid)}</b>
        <div className="hm-bars">
          {WEEK.map((h, i) => <i key={i} style={{ '--h': `${h}%`, '--i': i }} />)}
        </div>
        <div className="hm-days"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div>
        <div className="hm-ledger">
          <div><span>Fares today</span><b>₦25,000</b></div>
          <div><span>Daily fee</span><b>−₦{fmt(DAILY_FEE)}</b></div>
          <div><span>Commission</span><b>₦0</b></div>
        </div>
      </div>
      <div className="hm-chip hm-keep">Keep <b>100%</b></div>
    </div>
  );
}

/** About: photo from sabiride.net in a rounded frame with floating chips. */
export function AboutPhoto() {
  const [ok, setOk] = useState(true);
  return (
    <div className="hm hm-photo" aria-hidden="true">
      <div className="hm-frame">
        {ok && <img src="/images/founder_in_car.webp" alt="" width="1200" height="759" onError={() => setOk(false)} />}
      </div>
      <div className="hm-chip hm-made">Made in Abuja</div>
      <div className="hm-chip hm-users"><b>833</b> people on Sabi Ride</div>
    </div>
  );
}
