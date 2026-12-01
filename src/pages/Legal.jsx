import PageHero from '../components/PageHero.jsx';
import { usePageTitle } from '../components/Layout.jsx';
import { CONTACT, DAILY_FEE } from '../lib/site.js';
import { fmt } from '../lib/motion.js';

/*
 * DRAFT LEGAL TEXT, structured on the Privacy Policy and Rider Terms at sabiride.net/policy
 * (last updated 7 June 2024), with the fare and fee wording aligned to how the app works today.
 * The source itself is marked as a draft, so have counsel review this before launch,
 * then remove the draft notice below.
 */
const UPDATED = '1 December 2026';

const TERMS = [
  { id: 'definitions', h: 'Definitions', p: ['"Sabi Ride", "we" or "us" means SabiRide. "Rider" means you, the person using the app to book trips or deliveries. "Driver" means the independent transport provider or dispatch rider. "Services" means rides, deliveries and the other features of the platform.'] },
  { id: 'eligibility', h: 'Eligibility and your account', p: ['You must be at least 18 years old to use Sabi Ride.', 'You are responsible for your account and for keeping your password safe. The information you give us must be accurate and kept up to date.'] },
  { id: 'use', h: 'Using the services', p: ['Book rides only through the Sabi Ride app.', 'Be respectful to drivers and fellow riders. No smoking, alcohol or drug use in vehicles.', 'Your safety comes first. Report any incident to our support team.'] },
  { id: 'fares', h: 'Fares and payment', p: ['Riders offer a fare for each trip. When a driver accepts your offer, that agreed fare is the price of the trip.', 'Payment can be made by debit or credit card, digital wallet or cash, where available in the app.'] },
  { id: 'cancellations', h: 'Cancellations', p: ['Cancellations may be subject to a fee, unless stated otherwise in the app at the time of booking.'] },
  { id: 'drivers', h: 'Drivers and dispatch riders', p: [`Drivers and dispatch riders pay a daily platform fee, from ₦${fmt(DAILY_FEE)}, and keep 100% of their fares. Sabi Ride takes no commission.`, "Before driving, a driver must provide a valid driver's licence, NIN, vehicle licence, roadworthiness certificate and proof of ownership, and must maintain valid insurance."] },
  { id: 'lost', h: 'Lost property and disputes', p: ['You are responsible for your belongings. If you leave something in a vehicle, we will try to help reunite you with it.', 'Report any issue through the app. We will investigate and work to resolve disputes fairly and promptly.'] },
  { id: 'liability', h: 'Liability', p: ['Sabi Ride connects riders with independent drivers. To the extent allowed by law, Sabi Ride is not liable for damages or losses arising from the use of the services.'] },
  { id: 'law', h: 'Governing law', p: ['These terms are governed by and construed in accordance with the laws of Nigeria.'] },
  { id: 'changes', h: 'Changes to these terms', p: ['We may update these terms from time to time. The latest version will always be on this page.'] },
  { id: 'contact', h: 'Contact', p: [`Questions about these terms: ${CONTACT.email} or ${CONTACT.phone}.`] },
];

const PRIVACY = [
  { id: 'intro', h: 'Introduction', p: ['This policy explains how Sabi Ride collects, stores, uses and processes your information when you use our services.'] },
  { id: 'collect', h: 'Information you give us', p: ['Account information: first and last name, email, phone number, login details, address, profile picture, payment or banking information, and your settings, including accessibility settings.', "Verification information (drivers): government ID or passport, selfies and profile photos, proof of car ownership, driver's licence and certificate of roadworthiness.", 'User content: chats and recordings with our support team, ratings, and messages sent in the app.'] },
  { id: 'usage', h: 'Information from using the services', p: ['Location data, used to match you with drivers and plan your route.', 'Transaction information about your trips, deliveries and payments.'] },
  { id: 'use', h: 'How we use your information', p: ['To connect riders with drivers and other ride sharers, plan convenient routes, collect payments and send service updates.', 'To provide, improve and run our services, communicate with you, keep the platform secure and prevent fraud, and meet our legal obligations.', 'For other purposes with your consent.'] },
  { id: 'streaming', h: 'Live trip streaming', p: ['Streams are started by a rider or driver and shared only with the people they choose. Starting a stream is always optional.'] },
  { id: 'sharing', h: 'Who we share it with', p: ['Riders and drivers see what they need for a trip, such as name, car, plate and pickup point.', 'Affiliates: companies in the Sabi Ride group, who must honour this policy.', 'Business partners who help us provide products, services or promotions.', 'In a business transfer, such as a merger, sale, financing or acquisition.', 'Authorities, when the law requires it.'] },
  { id: 'retention', h: 'How long we keep it', p: ['We keep your information for as long as we need it for the purposes above, or longer where the law requires, for example for tax or accounting.', 'After that it is deleted or anonymised. Where that is not possible, such as in backups, it is stored securely and isolated from further use.'] },
  { id: 'minors', h: 'Children', p: ['Sabi Ride is not for anyone under 18, and we do not knowingly collect their data. If we find an account belongs to someone under 18, we deactivate it and delete the data.'] },
  { id: 'rights', h: 'Your rights', p: ['Subject to applicable law, including the Nigeria Data Protection Act, you can ask to access, correct or delete your information, and withdraw your consent at any time.'] },
  { id: 'contact', h: 'Contact', p: [`For privacy requests, email ${CONTACT.email} or call ${CONTACT.phone}.`] },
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
            <p className="draft-note">Draft. Replace with the final, reviewed legal text before launch.</p>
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
