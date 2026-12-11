import { personalInfo, services } from '../data/portfolio';
import { ArrowUpRightIcon, CheckIcon, MailIcon } from './Icons';
import SectionReveal from './SectionReveal';

export default function ServicesPage({ onNavigate }) {
  return (
    <section aria-labelledby="services-heading" className="py-section">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Services
            </p>
            <h1
              id="services-heading"
              className="mt-2 font-display text-4xl font-bold text-ink sm:text-5xl"
            >
              How I can help your team ship.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Available for select freelance projects, backend prototypes, and internships. {personalInfo.availability}.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <SectionReveal key={service.id} delay={idx * 80}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-sm transition-colors hover:border-primary/40">
                <div>
                  <span className="inline-block rounded-md bg-sand px-2.5 py-1 text-xs font-semibold text-primary">
                    {service.tag}
                  </span>
                  <h2 className="mt-4 font-display text-xl font-bold text-ink">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm text-ink">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="text-muted">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/#contact')}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-95"
                  >
                    <MailIcon className="h-4 w-4" />
                    <span>Discuss a project</span>
                  </button>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>

        {/* Simple workflow strip */}
        <SectionReveal delay={180}>
          <div className="mt-14 rounded-2xl border border-line bg-sand/60 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="font-display text-xl font-bold text-ink">
                  Straightforward collaboration
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Clear scope up front, weekly working demos, clean Git history, and documented setup instructions so you never get stuck with a black box.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/case-studies')}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary/50 hover:text-primary"
              >
                <span>See case studies</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

