/** Blue header used at the top of every inner page (keeps the white nav readable). */
export default function PageHero({ kicker, title, lede, children, tone = 'blue', compact = false }) {
  return (
    <section className={`page-hero page-hero-${tone}${compact ? ' compact' : ''}`}>
      <div className="wrap">
        {kicker && <span className="page-kicker">{kicker}</span>}
        <h1 className="h-display">{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {children}
      </div>
    </section>
  );
}
