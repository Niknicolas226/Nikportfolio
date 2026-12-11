import { ArrowUpRightIcon, CodeIcon } from './Icons';

/**
 * Pure CSS/SVG placeholder thumbnails so every project card looks intentional
 * without relying on external stock photos.
 */
function ProjectThumbnail({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        width="640"
        height="360"
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  const variant = project.thumbnailVariant || 'editorial';

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-sand p-6">
      {variant === 'editorial' && (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
          <rect x="20" y="20" width="180" height="140" rx="10" className="fill-surface stroke-line" strokeWidth="1.5" />
          <rect x="38" y="40" width="90" height="12" rx="4" className="fill-primary/80" />
          <rect x="38" y="64" width="140" height="7" rx="3" className="fill-muted/30" />
          <rect x="38" y="79" width="115" height="7" rx="3" className="fill-muted/30" />
          <rect x="38" y="106" width="60" height="26" rx="6" className="fill-accent/85" />
          <circle cx="248" cy="90" r="42" className="fill-primary/15 stroke-primary/40" strokeWidth="1.5" />
          <circle cx="268" cy="58" r="14" className="fill-accent/80" />
        </svg>
      )}

      {variant === 'waves' && (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
          <rect x="95" y="16" width="130" height="148" rx="18" className="fill-surface stroke-line" strokeWidth="1.5" />
          <path d="M110 112 Q135 80 160 100 T210 86 L210 144 L110 144 Z" className="fill-primary/20" />
          <path d="M110 112 Q135 80 160 100 T210 86" fill="none" className="stroke-primary" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="160" cy="56" r="14" className="fill-accent/85" />
          <rect x="130" y="128" width="60" height="6" rx="3" className="fill-muted/35" />
        </svg>
      )}

      {variant === 'grid' && (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
          <rect x="28" y="24" width="80" height="60" rx="8" className="fill-surface stroke-line" strokeWidth="1.5" />
          <rect x="120" y="24" width="80" height="60" rx="8" className="fill-primary/15 stroke-primary/40" strokeWidth="1.5" />
          <rect x="212" y="24" width="80" height="60" rx="8" className="fill-surface stroke-line" strokeWidth="1.5" />
          <rect x="28" y="96" width="172" height="60" rx="8" className="fill-surface stroke-line" strokeWidth="1.5" />
          <rect x="212" y="96" width="80" height="60" rx="8" className="fill-accent/20 stroke-accent/50" strokeWidth="1.5" />
          <circle cx="160" cy="54" r="12" className="fill-primary" />
          <rect x="46" y="118" width="110" height="8" rx="4" className="fill-primary/60" />
          <rect x="46" y="134" width="76" height="6" rx="3" className="fill-muted/35" />
        </svg>
      )}

      {variant === 'cards' && (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
          <rect x="34" y="26" width="252" height="128" rx="12" className="fill-surface stroke-line" strokeWidth="1.5" />
          <polyline
            points="54,122 98,96 142,108 186,66 230,78 266,48"
            fill="none"
            className="stroke-primary"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="186" cy="66" r="5" className="fill-accent" />
          <circle cx="266" cy="48" r="5" className="fill-primary" />
          <rect x="54" y="44" width="70" height="8" rx="4" className="fill-muted/35" />
        </svg>
      )}

      <span className="absolute right-3 top-3 rounded-md border border-line bg-canvas/90 px-2 py-0.5 text-[11px] font-medium text-muted">
        {project.category}
      </span>
    </div>
  );
}

export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-editorial">
      {/* Clickable Card Trigger for Modal */}
      <button
        type="button"
        onClick={(e) => onOpen(project, e.currentTarget)}
        aria-label={`Open case study for ${project.title}`}
        className="flex flex-1 flex-col text-left focus-visible:outline-offset-[-2px]"
      >
        <div className="aspect-video w-full overflow-hidden border-b border-line">
          <ProjectThumbnail project={project} />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-ink transition-colors group-hover:text-primary">
              {project.title}
            </h3>
          </div>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
            {project.shortDescription}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.tech.map((item) => (
              <li
                key={item}
                className="rounded-md bg-sand px-2.5 py-1 text-xs font-medium text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </button>

      {/* Direct Action Links */}
      <div className="flex items-center justify-between border-t border-line px-6 py-3.5 text-xs font-semibold">
        <div className="flex items-center gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary hover:underline"
            >
              <span>Live Demo</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted hover:text-ink hover:underline"
            >
              <CodeIcon className="h-3.5 w-3.5" />
              <span>Source Code</span>
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => onOpen(project, e.currentTarget)}
          className="text-accent hover:underline"
        >
          Details →
        </button>
      </div>
    </article>
  );
}

