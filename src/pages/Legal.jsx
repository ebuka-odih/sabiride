import PageHero from '../components/PageHero.jsx';
import { usePageTitle } from '../components/Layout.jsx';
import { CONTACT, DAILY_FEE } from '../lib/site.js';
import { fmt } from '../lib/motion.js';

/*
 * DRAFT LEGAL TEXT. Written from what the site already says about the service.
 * Have it reviewed and replaced by counsel before launch; remove the notice below once done.
 */
const UPDATED = '1 December 2026';

const TERMS = [
  { id: 'about', h: 'About these terms', p: ['These terms cover your use of the Sabi Ride website and app, whether you ride, drive or deliver. By creating an account you agree to them.'] },
  { id: 'accounts', h: 'Your account', p: ['You must give accurate details and keep your login safe. You are responsible for activity on your account.', 'You must be old enough to enter a contract under Nigerian law to create an account.'] },
  { id: 'fares', h: 'Fares and payment', p: ['Riders offer a fare for each trip. When a driver accepts, that agreed fare is the price of the trip.', 'Payment is made by the methods shown in the app at the time of booking.'] },
  { id: 'drivers', h: 'Drivers and dispatch riders', p: [`Drivers and dispatch riders pay a daily platform fee, currently from ₦${fmt(DAILY_FEE)}. Sabi Ride takes no commission on fares.`, "Before driving, you must provide a valid driver's licence, NIN, vehicle licence, roadworthiness certificate and proof of ownership, and keep them current."] },
  { id: 'conduct', h: 'Conduct and safety', p: ['Treat everyone with respect. Riders and drivers rate each other after every trip, and accounts may be suspended for unsafe or abusive behaviour.', 'Live trip streaming is for safety. Do not use it to harass or record people for other purposes.'] },
  { id: 'liability', h: 'Liability', p: ['Sabi Ride connects riders with independent drivers and dispatch riders. To the extent allowed by law, our liability is limited to the amount you paid for the trip in question.'] },
  { id: 'changes', h: 'Changes to these terms', p: ['We may update these terms. If changes are significant we will tell you in the app before they take effect.'] },
  { id: 'contact', h: 'Contact', p: [`Questions about these terms: ${CONTACT.email} or ${CONTACT.phone}.`] },
];

const PRIVACY = [
  { id: 'collect', h: 'What we collect', p: ['Account details: your name, phone number, email and city.', 'Trip details: pickup and drop-off locations, routes, fares and ratings.', "For drivers and dispatch riders: identity and vehicle documents such as driver's licence, NIN, vehicle licence, roadworthiness and proof of ownership."] },
  { id: 'use', h: 'How we use it', p: ['To match riders with drivers, show trip progress, process payments and payouts, verify drivers, keep trips safe, and provide support.'] },
  { id: 'streaming', h: 'Live trip streaming', p: ['Streams are started by a rider or driver and shared only with the people they choose. Starting a stream is always optional.'] },
  { id: 'sharing', h: 'Who we share it with', p: ['Riders and drivers see the details they need for a trip, such as name, car, plate and pickup point. We share data with service providers who help run Sabi Ride, and with authorities when the law requires it. We do not sell your personal data.'] },
  { id: 'rights', h: 'Your rights', p: ['Under the Nigeria Data Protection Act you can ask to see, correct or delete your personal data, or object to how we use it.'] },
  { id: 'retention', h: 'How long we keep it', p: ['We keep data for as long as your account is active and as long as needed afterwards to meet legal, safety and accounting obligations.'] },
  { id: 'contact', h: 'Contact', p: [`For privacy requests, email ${CONTACT.email}.`] },
];

function LegalPage({ title, kicker, sections }) {
  usePageTitle(title);
  return (
    <>
      <PageHero compact kicker={kicker} title={title} lede={`Last updated ${UPDATED}`} />
      <section className="section">
        <div className="wrap legal">
          <nav className="legal-toc" aria-label="On this page">
            <b>On this page</b>
            {sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.h}</a>)}
          </nav>
          <div className="prose">
            <p className="draft-note">Draft summary. Replace with the final, reviewed legal text before launch.</p>
            {sections.map((s) => (
              <section key={s.id} id={s.id}>
                <h2>{s.h}</h2>
                {s.p.map((t) => <p key={t}>{t}</p>)}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export const Terms = () => <LegalPage title="Terms and conditions" kicker="Legal" sections={TERMS} />;
export const Privacy = () => <LegalPage title="Privacy policy" kicker="Legal" sections={PRIVACY} />;
