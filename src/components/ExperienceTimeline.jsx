import { experiences } from '../data/portfolio';
import { AwardIcon, BriefcaseIcon, GraduationCapIcon } from './Icons';
import SectionReveal from './SectionReveal';

function TypeIcon({ type }) {
  if (type === 'Education') return <GraduationCapIcon className="h-4 w-4" />;
  if (type === 'Certification') return <AwardIcon className="h-4 w-4" />;
  return <BriefcaseIcon className="h-4 w-4" />;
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
              Experience &amp; education
            </h2>
            <p className="mt-3 text-base text-muted">
              Roles, degrees, and certifications that shaped how I build and collaborate.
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
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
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

                    <time className="shrink-0 self-start rounded-lg border border-line bg-canvas px-3 py-1 text-xs font-semibold text-muted sm:self-center">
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

