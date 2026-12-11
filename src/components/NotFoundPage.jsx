import { ArrowUpRightIcon } from './Icons';

export default function NotFoundPage({ path, onNavigate }) {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="flex min-h-[70vh] items-center py-section"
    >
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-sm font-semibold uppercase tracking-[0.25em] text-accent">
          Error 404
        </p>
        <h1
          id="not-found-heading"
          className="mt-3 font-display text-5xl font-bold tracking-tight text-ink sm:text-6xl"
        >
          Page not found.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          The route <code className="rounded bg-sand px-2 py-0.5 text-sm text-ink">{path}</code> doesn&apos;t exist or may have moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-canvas shadow-editorial transition-transform hover:-translate-y-0.5"
          >
            <span>Back to Home</span>
            <ArrowUpRightIcon className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/case-studies')}
            className="rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-primary/50 hover:text-primary"
          >
            Case Studies
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-primary/50 hover:text-primary"
          >
            Blog
          </button>
        </div>
      </div>
    </section>
  );
}

