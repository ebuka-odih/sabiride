import { Link, useParams } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { ArrowIcon } from '../components/Icons.jsx';
import { usePageTitle } from '../components/Layout.jsx';
import { POSTS, formatDate } from '../lib/posts.js';
import NotFound from './NotFound.jsx';

function Block({ block }) {
  if (block.h) return <h2>{block.h}</h2>;
  if (block.list) return <ul>{block.list.map((li) => <li key={li}>{li}</li>)}</ul>;
  return <p>{block.p}</p>;
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = POSTS.find((p) => p.slug === slug);
  usePageTitle(post?.title ?? 'Post not found');
  if (!post) return <NotFound />;

  const others = POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <PageHero compact kicker={`${post.tag} · ${formatDate(post.date)}`} title={post.title} lede={post.excerpt} />
      <section className="section">
        <div className="wrap">
          <article className="prose article">
            {post.body.map((b, i) => <Block key={i} block={b} />)}
          </article>
          <div className="article-foot">
            <Link to="/blog" className="text-link back-link"><ArrowIcon /> All posts</Link>
          </div>
        </div>
      </section>
      {others.length > 0 && (
        <section className="section section-paper">
          <div className="wrap">
            <h2 className="h2 h2-sm">Keep reading</h2>
            <div className="post-grid">
              {others.map((p) => (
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
      )}
    </>
  );
}
