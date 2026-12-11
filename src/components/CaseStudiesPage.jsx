import { useState } from 'react';
import { projectCategories, projects } from '../data/portfolio';
import { ArrowUpRightIcon, CodeIcon } from './Icons';
import SectionReveal from './SectionReveal';

export default function CaseStudiesPage({ onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section aria-labelledby="case-studies-heading" className="py-section">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                Case Studies
              </p>
              <h1
                id="case-studies-heading"
                className="mt-2 font-display text-4xl font-bold text-ink sm:text-5xl"
              >
                Deep dives into what I&apos;ve built.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                Each project broken down by problem, engineering approach, and measurable outcome.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter case studies by category"
              className="flex flex-wrap gap-2"
            >
              {projectCategories.map((category) => {
                const isPressed = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isPressed}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                      isPressed
                        ? 'bg-primary text-canvas shadow-sm'
                        : 'border border-line bg-surface text-muted hover:border-primary/40 hover:text-ink'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        <div className="mt-12 space-y-8">
          {filtered.map((project, idx) => (
            <SectionReveal key={project.id} delay={idx * 70}>
              <article className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-center">
                  <div>
                    <span className="inline-block rounded-md bg-sand px-2.5 py-1 text-xs font-semibold text-primary">
                      {project.category} • {project.role}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                      {project.title}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-canvas transition-opacity hover:opacity-95"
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
                        className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-canvas px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-primary/50 hover:text-primary"
                      >
                        <CodeIcon className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>

                <p className="mt-5 text-base leading-relaxed text-ink">
                  {project.fullDescription}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 rounded-xl border border-line bg-canvas p-5 md:grid-cols-3">
                  <div>
                    <h3 className="font-display text-xs font-bold uppercase tracking-wider text-accent">
                      Challenge
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {project.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xs font-bold uppercase tracking-wider text-primary">
                      Solution
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {project.solution}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-xs font-bold uppercase tracking-wider text-ink">
                      Outcome
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {project.outcome}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                  {project.tech.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-line bg-sand px-3 py-1 text-xs font-medium text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </SectionReveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="rounded-xl border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary/50 hover:text-primary"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </section>
  );
}

