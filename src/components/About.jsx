import { personalInfo, stats } from '../data/portfolio';
import SectionReveal from './SectionReveal';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-section">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Bio & quick facts */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                About Me
              </p>
              <h2
                id="about-heading"
                className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl"
              >
                Thoughtful engineering meets warm, human-centered design.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                {personalInfo.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Fun facts / what I'm into */}
              <div className="mt-8 rounded-2xl border border-line/80 bg-surface/85 p-6 shadow-editorial backdrop-blur-md">
                <h3 className="font-display text-base font-semibold text-ink">
                  Highlights &amp; focus areas
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {personalInfo.funFacts.map((fact, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-muted">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Portrait & Key stats grid */}
            <div className="space-y-4 lg:col-span-5 lg:pt-4">
              {personalInfo.avatarUrl && (
                <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-primary/25 bg-surface/85 shadow-editorial-lg ring-1 ring-primary/10 backdrop-blur-md lg:max-w-none">
                  <img
                    src={personalInfo.avatarUrl}
                    alt={`${personalInfo.name} in the mountains`}
                    width="800"
                    height="800"
                    loading="lazy"
                    className="aspect-square w-full object-cover object-center"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, idx) => (
                  <SectionReveal key={stat.label} delay={idx * 75}>
                    <div className="flex h-full flex-col justify-between rounded-2xl border border-line/80 bg-surface/85 p-6 shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-primary/45">
                      <span className="font-display text-3xl font-bold text-primary sm:text-4xl">
                        {stat.value}
                      </span>
                      <span className="mt-3 text-sm font-medium text-muted">
                        {stat.label}
                      </span>
                    </div>
                  </SectionReveal>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

