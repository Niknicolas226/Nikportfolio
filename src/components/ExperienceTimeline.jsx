import { experiences } from '../data/portfolio';
import { AwardIcon, BriefcaseIcon, GraduationCapIcon } from './Icons';
import SectionReveal from './SectionReveal';

function TypeIcon({ type }) {
  if (type === 'Education') return <GraduationCapIcon className="h-4 w-4" />;
  if (type === 'Certification') return <AwardIcon className="h-4 w-4" />;
  return <BriefcaseIcon className="h-4 w-4" />;
}

function CertBrandLogo({ brand }) {
  if (brand === 'microsoft') {
    return (
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas/80 p-2"
        title="Microsoft"
      >
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <rect x="2" y="2" width="9.2" height="9.2" fill="#F25022" />
          <rect x="12.8" y="2" width="9.2" height="9.2" fill="#7FBA00" />
          <rect x="2" y="12.8" width="9.2" height="9.2" fill="#00A4EF" />
          <rect x="12.8" y="12.8" width="9.2" height="9.2" fill="#FFB900" />
        </svg>
      </span>
    );
  }

  if (brand === 'google') {
    return (
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas/80 p-2"
        title="Google Analytics"
      >
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <rect x="16" y="3" width="5" height="18" rx="2.5" fill="#F9AB00" />
          <rect x="9.5" y="10" width="5" height="11" rx="2.5" fill="#E37400" />
          <circle cx="5.5" cy="18.5" r="2.5" fill="#E37400" />
        </svg>
      </span>
    );
  }

  if (brand === 'huggingface') {
    return (
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas/80 p-1.5"
        title="Hugging Face"
      >
        <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FFD21E" />
          <circle cx="8.8" cy="10.2" r="1.2" fill="#1F2937" />
          <circle cx="15.2" cy="10.2" r="1.2" fill="#1F2937" />
          <path
            d="M8.5 13.8c1 1.7 2.2 2.4 3.5 2.4s2.5-.7 3.5-2.4"
            fill="none"
            stroke="#1F2937"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="6.2" cy="12.6" r="1.1" fill="#F59E0B" opacity="0.7" />
          <circle cx="17.8" cy="12.6" r="1.1" fill="#F59E0B" opacity="0.7" />
        </svg>
      </span>
    );
  }

  if (brand === 'gfg') {
    return (
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas/80 p-1.5"
        title="GeeksforGeeks"
      >
        <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
          <path
            d="M15.6 16H9.8a4.2 4.2 0 1 1 3.4-6.7M16.4 16h5.8a4.2 4.2 0 1 0-3.4-6.7M9.8 16a4.2 4.2 0 1 0 3.4 6.7M22.2 16a4.2 4.2 0 1 1-3.4 6.7"
            fill="none"
            stroke="#2F8D46"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }

  return null;
}

export default function ExperienceTimeline() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-y border-line bg-sand/50 py-section"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Background
            </p>
            <h2
              id="experience-heading"
              className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl"
            >
              Experience, education &amp; certifications
            </h2>
            <p className="mt-3 text-base text-muted">
              Degrees, training programs, and certifications that shaped how I build and solve problems.
            </p>
          </div>
        </SectionReveal>

        <ol className="relative ml-3 mt-12 space-y-8 border-l-2 border-line pl-6 sm:ml-4 sm:pl-8">
          {experiences.map((item, idx) => (
            <li key={item.id} className="relative">
              <SectionReveal delay={idx * 75}>
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[35px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-line bg-surface text-primary shadow-sm sm:-left-[43px]"
                >
                  <TypeIcon type={item.type} />
                </span>

                <div className="rounded-2xl border border-line/80 bg-surface/85 p-6 shadow-editorial backdrop-blur-md transition-colors hover:border-primary/40">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-3.5">
                      {item.certLogo && <CertBrandLogo brand={item.certLogo} />}
                      <div>
                        <span className="inline-block rounded-md bg-sand px-2.5 py-0.5 text-xs font-semibold text-primary">
                          {item.type}
                        </span>
                        <h3 className="mt-2 font-display text-xl font-bold text-ink">
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium text-muted">
                          {item.organization}
                          {item.location ? ` • ${item.location}` : ''}
                        </p>
                      </div>
                    </div>

                    <time className="shrink-0 self-start rounded-lg border border-line bg-canvas px-3 py-1 text-xs font-semibold text-muted">
                      {item.dates}
                    </time>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SectionReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
