import { skillCategories } from '../data/portfolio';
import SectionReveal from './SectionReveal';

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-y border-line bg-sand/50 py-section"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Capabilities
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl"
            >
              Skills &amp; everyday toolkit
            </h2>
            <p className="mt-3 text-base text-muted">
              A practical set of technologies, design practices, and collaboration habits I rely on to ship reliable products.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group, idx) => (
            <SectionReveal key={group.category} delay={idx * 70}>
              <div className="flex h-full flex-col rounded-2xl border border-line/80 bg-surface/85 p-6 shadow-editorial backdrop-blur-md transition-colors hover:border-primary/45">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-ink">
                    {group.category}
                  </h3>
                  <span className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-primary">
                    {group.items.length}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted">{group.description}</p>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.category} skills`}>
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-line bg-canvas/80 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

