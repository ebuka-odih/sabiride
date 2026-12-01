import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { ArrowIcon } from '../components/Icons.jsx';
import { usePageTitle } from '../components/Layout.jsx';
import { POSTS, formatDate } from '../lib/posts.js';

const TAGS = ['All', ...new Set(POSTS.map((p) => p.tag))];

export default function Blog() {
  usePageTitle('News and updates');
  const [tag, setTag] = useState('All');
  const posts = tag === 'All' ? POSTS : POSTS.filter((p) => p.tag === tag);
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHero
        compact
        kicker="News and updates"
        title="From the Sabi Ride team."
        lede="Guides for riders and drivers, product updates and safety news."
      />

      <section className="section">
        <div className="wrap">
          <div className="seg seg-tags" role="group" aria-label="Filter posts">
            {TAGS.map((t) => (
              <button key={t} type="button" className={t === tag ? 'on' : undefined} aria-pressed={t === tag} onClick={() => setTag(t)}>{t}</button>
            ))}
          </div>

          {featured && (
            <Link to={`/blog/${featured.slug}`} className="post-featured">
              <div className="post-art" aria-hidden="true"><span>{featured.tag}</span></div>
              <div>
                <span className="post-meta">{featured.tag} · {formatDate(featured.date)}</span>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <span className="text-link">Read more <ArrowIcon /></span>
              </div>
            </Link>
          )}

          <div className="post-grid">
            {rest.map((p) => (
              <Link key={p.slug} to={`/blog/${p.slug}`} className="post-card">
                <span className="post-meta">{p.tag} · {formatDate(p.date)}</span>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <span className="text-link">Read more <ArrowIcon /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
