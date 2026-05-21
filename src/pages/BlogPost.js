import React from "react";
import { useParams, Link } from "react-router-dom";
import { getPost, POSTS, formatDate } from "../data/blog";
import { BUSINESS } from "../config";
import CtaSection from "../components/CtaSection";
import NotFound from "./NotFound";

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);

  if (!post) return <NotFound />;

  const related = POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <article className="post">
        <div className="post-hero">
          <div
            className="post-hero-bg"
            style={{ backgroundImage: `url(${post.image})` }}
          />
          <div className="post-hero-overlay" />
          <div className="container post-hero-inner">
            <nav className="crumbs">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/blog">Blog</Link>
              <span>/</span>
              <span>{post.category}</span>
            </nav>
            <span className="blog-tag">{post.category}</span>
            <h1>{post.title}</h1>
            <span className="blog-meta">
              {formatDate(post.date)} · {post.readMinutes} min read
            </span>
          </div>
        </div>

        <div className="container post-body">
          <div className="post-content">
            <p className="post-lead">{post.excerpt}</p>
            {post.body.map((block, i) => {
              if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
              if (block.type === "ul")
                return (
                  <ul key={i} className="check-list">
                    {block.items.map((it, j) => (
                      <li key={j}>{it}</li>
                    ))}
                  </ul>
                );
              return <p key={i}>{block.text}</p>;
            })}

            <div className="post-inline-cta">
              <h3>Ready for a free roof inspection?</h3>
              <p>
                Get an honest assessment from Utah's trusted local roofer — no
                cost, no obligation.
              </p>
              <div className="hero-actions">
                <Link to="/contact" className="btn btn-primary">
                  Get My Free Estimate
                </Link>
                <a href={BUSINESS.phoneHref} className="btn btn-outline">
                  ☎ {BUSINESS.phone}
                </a>
              </div>
            </div>
          </div>

          <aside className="post-aside">
            <div className="aside-card">
              <h4>More Articles</h4>
              <ul className="aside-posts">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link to={`/blog/${r.slug}`}>
                      <div
                        className="aside-thumb"
                        style={{ backgroundImage: `url(${r.image})` }}
                      />
                      <span>{r.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="aside-card aside-cta">
              <h4>Talk to a Roofer</h4>
              <p>Same-day estimates available across Utah.</p>
              <a href={BUSINESS.phoneHref} className="btn btn-primary btn-block">
                ☎ {BUSINESS.phone}
              </a>
              <Link to="/contact" className="btn btn-outline btn-block">
                Request Estimate
              </Link>
            </div>
          </aside>
        </div>
      </article>

      <CtaSection />
    </>
  );
}
