import { blogPosts } from '../data/portfolio';
import SectionReveal from './SectionReveal';

export default function BlogPage({ slug, onNavigate }) {
  const activePost = slug ? blogPosts.find((p) => p.slug === slug) : null;

  if (slug && !activePost) {
    return (
      <section className="py-section">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Article Not Found
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink">
            That post doesn&apos;t exist.
          </h1>
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="mt-6 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-canvas"
          >
            ← All articles
          </button>
        </div>
      </section>
    );
  }

  if (activePost) {
    return (
      <article aria-labelledby="article-heading" className="py-section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="text-sm font-semibold text-primary hover:underline"
          >
            ← Back to all articles
          </button>

          <header className="mt-6 border-b border-line pb-6">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-muted">
              <span className="rounded-md bg-sand px-2.5 py-1 text-primary">
                {activePost.category}
              </span>
              <time dateTime={activePost.date}>{activePost.date}</time>
              <span aria-hidden>•</span>
              <span>{activePost.readTime}</span>
            </div>

            <h1
              id="article-heading"
              className="mt-4 font-display text-3xl font-bold text-ink sm:text-4xl"
            >
              {activePost.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {activePost.excerpt}
            </p>
          </header>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-ink">
            {activePost.content.map((paragraph, idx) => (
              <p key={idx} className="text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>
    );
  }

  return (
    <section aria-labelledby="blog-heading" className="py-section">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Blog &amp; Notes
            </p>
            <h1
              id="blog-heading"
              className="mt-2 font-display text-4xl font-bold text-ink sm:text-5xl"
            >
              Writing on backend systems &amp; AI.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Short engineering notes from building Python APIs, local-first tools, and applied ML projects.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, idx) => (
            <SectionReveal key={post.slug} delay={idx * 75}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-muted">
                    <span className="rounded-md bg-sand px-2.5 py-0.5 font-semibold text-primary">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold text-ink">
                    {post.title}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs">
                  <time dateTime={post.date} className="font-medium text-muted">
                    {post.date}
                  </time>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/blog/${post.slug}`)}
                    className="font-semibold text-accent hover:underline"
                  >
                    Read article →
                  </button>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

