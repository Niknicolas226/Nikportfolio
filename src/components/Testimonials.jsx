import { testimonials } from '../data/portfolio';
import SectionReveal from './SectionReveal';

export default function Testimonials() {
  // Automatically hide this section if there are no testimonials
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="py-section">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Kind Words
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl"
            >
              From people I&apos;ve worked with
            </h2>
          </div>
        </SectionReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, idx) => (
            <SectionReveal key={item.id} delay={idx * 80}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-sm">
                <blockquote className="text-sm leading-relaxed text-ink sm:text-base">
                  <span
                    className="mb-2 block font-display text-3xl leading-none text-accent"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  {item.quote}
                </blockquote>

                <figcaption className="mt-6 border-t border-line pt-4">
                  <p className="font-display text-sm font-bold text-ink">{item.name}</p>
                  <p className="text-xs text-muted">{item.role}</p>
                </figcaption>
              </figure>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

