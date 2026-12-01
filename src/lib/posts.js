/*
 * Blog posts. Static for now — swap this file for a CMS/API call later.
 * Body is an array of blocks: { p } paragraph, { h } heading, { list: [] } bullets.
 */
export const POSTS = [
  {
    slug: 'how-offering-your-own-fare-works',
    title: 'How offering your own fare works',
    date: '2026-11-18',
    tag: 'Riders',
    excerpt: 'You name the price, drivers choose the offers that work for them. Here is what happens between tapping "Find a driver" and getting picked up.',
    body: [
      { p: 'On most ride apps the price is set for you. On Sabi Ride, you make the offer.' },
      { h: 'Step by step' },
      { list: [
        'Enter your pickup point and destination.',
        'See the route, then type the fare you want to pay.',
        'Your offer goes to verified drivers nearby.',
        'A driver accepts, and you see their name, car and plate before they arrive.',
      ] },
      { h: 'Tips for a quick match' },
      { p: 'Offers close to what the trip usually costs get accepted fastest. If nobody accepts after a short while, nudge the fare up a little and send it again.' },
      { p: 'The fare you agree is the fare you pay. No surge surprises at the end of the trip.' },
    ],
  },
  {
    slug: 'live-streaming-your-trip',
    title: 'Live-streaming your trip: a quick guide',
    date: '2026-11-04',
    tag: 'Safety',
    excerpt: 'Let the people who care watch your ride in real time. Riders and drivers can both start a stream.',
    body: [
      { p: 'Live trip streaming lets you share a view of your ride with people you trust, from pickup until you arrive.' },
      { h: 'Starting a stream' },
      { list: [
        'Open the trip screen once your driver has accepted.',
        'Tap to start streaming.',
        'Share the link with family or friends.',
      ] },
      { p: 'They can watch the trip live and see when you arrive. Drivers can stream too, so safety works in both directions.' },
    ],
  },
  {
    slug: 'why-a-daily-fee-instead-of-commission',
    title: 'Why we charge drivers a daily fee instead of commission',
    date: '2026-10-21',
    tag: 'Drivers',
    excerpt: 'Drivers keep every naira of the fare. Here is how the daily fee works and what it means for take-home pay.',
    body: [
      { p: 'Many ride apps take a percentage of every fare. The busier a driver is, the more they hand over.' },
      { p: 'Sabi Ride works differently. Drivers pay a small daily fee, from ₦900, and keep the full fare on every trip.' },
      { h: 'What that looks like' },
      { p: 'On ₦25,000 of fares in a day, an app taking 25% leaves a driver with ₦18,750. With a ₦900 daily fee, the same driver keeps ₦24,100.' },
      { p: 'Try your own numbers with the calculator on our Drive page.' },
    ],
  },
  {
    slug: 'what-we-check-before-anyone-drives',
    title: 'What we check before anyone drives',
    date: '2026-10-07',
    tag: 'Safety',
    excerpt: 'Every Sabi driver and dispatch rider is verified before their first trip. These are the documents we look at.',
    body: [
      { p: 'You should know who is driving you. That is why every driver is checked before they can accept a single trip.' },
      { h: 'The checks' },
      { list: ["Driver's licence", 'NIN', 'Vehicle licence', 'Roadworthiness', 'Proof of ownership'] },
      { p: 'After every trip, riders and drivers rate each other, so good behaviour is noticed on both sides.' },
    ],
  },
];

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-NG', { day: 'numeric', month: 'long', year: 'numeric' });
