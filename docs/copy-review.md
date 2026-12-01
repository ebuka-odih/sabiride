# Copy review: suggested improvements

Suggestions only. Nothing here has been applied to the site yet.
Each item shows **where**, the **current** text, a **suggested** rewrite, and **why**.
Ordered by impact, highest first.

---

## 1. Fix first (trust and accuracy)

| # | Where | Current | Suggested | Why |
|---|---|---|---|---|
| 1 | Home + About stats (`src/lib/site.js` `STATS`) | "74 Completed rides" next to "833 People on Sabi Ride" | Hide the stats band until rides are in the thousands, or show only "254 verified drivers" | 74 rides reads as a very early product and undercuts the "833 users" figure. A single strong number beats four weak ones. |
| 2 | Service names, site-wide | "Shared rides" (home tile), "Ride sharing" (services), "Group rides" (both) | Choose one set and use it everywhere: **Ride sharing**, **Group rides**, **VIP ride**, **Dispatch**, **Food delivery**, **Groceries** | Mixed names make people wonder whether these are different products. |
| 3 | Brand name, site-wide | "Sabi Ride" in text, "SabiRide" in the logo fallback and on sabiride.net | Always "Sabi Ride" in text | Consistency and search. |
| 4 | Drive FAQ: "When are the busiest times?" | "Weekday mornings and evenings, plus weekends, usually bring the most requests." | Keep only if trip data backs it. Otherwise: "Requests come in throughout the day. Many drivers go online for the morning and evening rush." | Avoid claims the data can't support. |
| 5 | About mission | "To offer unparalleled transportation services that exceed our customers' expectations, combining innovative technology with exceptional service." | "To make getting around Nigerian cities safe, fair and easy, for the people who ride and the people who drive." | The current line is generic corporate wording that could belong to any company. The rewrite says what Sabi actually does. |

## 2. Vague or loose copy (tighten it)

| # | Where | Current | Suggested | Why |
|---|---|---|---|---|
| 6 | Home hero lede | "Name your own fare, ride with drivers we've verified, and stream the trip live to the people who care. Rides, dispatch, group and shared trips in one app." | "Name your fare. Ride with verified drivers. Let the people who care watch your trip live." | Three short promises scan faster than one long sentence. The services list repeats the section below. |
| 7 | Home "Pick how you want to move" lede | "Each one below is playing just as it works in the app." | "Every card below works like the app: drag the fare, tap Find a driver, watch it happen." | The current line is awkward. The rewrite tells people they can interact with the cards. |
| 8 | Home Safety lede | "Safety isn't an add-on at Sabi Ride. It's built into every trip, for riders and drivers." | "Every driver is checked before their first trip. Every ride can be streamed live. Everyone gets rated." | Facts are more convincing than "built into every trip". |
| 9 | Drive perk: "More trips, more money" | "Requests come in all day, so you stand to get more trips." | "Riders book from morning to night, so there's always a fare to take." | "Stand to get" is hedged and weak. |
| 10 | Drive hero title | "Own your schedule. Earn big as a Sabi driver." | "Own your schedule. Keep every naira you earn." | "Earn big" is vague. "Keep every naira" is the real advantage (no commission). |
| 11 | Dock (mobile download bar) | "Offer your fare and ride safe" | "Name your fare. Ride safe." | Shorter, and it matches the hero wording. |
| 12 | Services "Food delivery" bullets | "Your favourite spots", "Delivered to your door" | "Restaurants near you", "Tracked to your door", "Pay in the app" | The current bullets repeat the description. Each bullet should add something new. |
| 13 | Services "Groceries" bullets | "Everyday essentials", "Picked up for you" | "Markets and supermarkets", "Picked up and delivered", "Track every step" | Same reason. |
| 14 | About values heading | "Four values." | "What we stand for." (move the current kicker text into the heading) | "Four values" is a count, not a message. |
| 15 | How it works heading | "No surprises." | "No surprises at the end of the trip." | Says what the surprise would have been (the fare). |

## 3. Products page

| # | Where | Current | Suggested | Why |
|---|---|---|---|---|
| 16 | Hero title | "Moving Africa forward." | "One app today. A whole mobility ecosystem tomorrow." | "Moving Africa forward" is a slogan many companies use. The rewrite explains the page. |
| 17 | AI section lede | "AI is how we plan to make every part of Sabi work better together: fairer fares, safer trips, faster deliveries and a fleet that runs for less. These are on our roadmap and will roll out as each is ready." | "We're building Sabi AI to make fares fairer, trips safer, deliveries faster and electric fleets cheaper to run. Each feature launches when it's ready." | About 30% shorter, with the same honest roadmap framing. |
| 18 | EV owners section | "Drive electric with confidence." | Keep it. Consider the sub-line "Never wonder where to charge again." | The current heading is strong. The sub-line names the exact worry it removes. |
| 19 | Sabi Cash heading | "Powering the future of mobility finance." | "Pay, get paid and own a stake in the cars that move your city." | Plain benefit instead of "future of finance" jargon. |

## 4. Small fixes

- **Commas and dashes:** keep sentences short. Several ledes run past 30 words; aim for under 25.
- **Numbers:** write money consistently as ₦25,000, never "25,000 Naira".
- **Calls to action:** "Get the app" in the nav, "Download" on the dock and "Book in the app" on cards are fine, but use one verb for one action across the site.
- **Legal pages:** the draft notice must stay until the reviewed text replaces it.
- **Blog:** the four posts are placeholders with made-up dates. Replace them or hide `/blog` from the footer until real posts exist.

---

To apply any of these, point to the numbers (e.g. "apply 1, 5, 6–11").
