import { useState } from 'react';
import { personalInfo, socialLinks } from '../data/portfolio';
import { ArrowUpRightIcon, CheckIcon, MailIcon, MapPinIcon } from './Icons';
import SectionReveal from './SectionReveal';

const INITIAL_FORM = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    // EDIT: To use Formspree instead of a mailto: link, replace the mailto block below with:
    // fetch('https://formspree.io/f/YOUR_FORMSPREE_ID', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    //   body: JSON.stringify(form),
    // });
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setSubmitted(true);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line bg-sand/50 py-section"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left column: friendly intro & direct links */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                Get In Touch
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl"
              >
                Let&apos;s build something together.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Whether you have a role in mind, a freelance project, or just want to say hello, my inbox is open. I usually reply within one business day.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3 rounded-xl border border-line bg-surface p-4 text-sm font-medium text-ink transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <MailIcon className="h-4 w-4" />
                  </span>
                  <span>{personalInfo.email}</span>
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-line bg-surface p-4 text-sm text-muted">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sand text-accent">
                    <MapPinIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-medium text-ink">{personalInfo.location}</p>
                    <p className="text-xs text-muted">{personalInfo.availability}</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Elsewhere
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2.5">
                  {socialLinks
                    .filter((s) => Boolean(s.url))
                    .map((social) => (
                      <li key={social.name}>
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-primary/50 hover:text-primary"
                        >
                          <span>{social.name}</span>
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            </div>

            {/* Right column: validated contact form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Jane Doe"
                      className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-primary"
                    />
                    {errors.name && (
                      <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-accent">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="jane@example.com"
                      className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-primary"
                    />
                    {errors.email && (
                      <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-accent">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell me a little about your project, timeline, or role..."
                    className="mt-1.5 w-full rounded-xl border border-line bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-primary"
                  />
                  {errors.message && (
                    <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-accent">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-canvas shadow-editorial transition-transform hover:-translate-y-0.5 hover:opacity-95"
                  >
                    <MailIcon className="h-4 w-4" />
                    <span>Send message</span>
                  </button>

                  <p className="text-xs text-muted">
                    Opens your email app with a prefilled draft.
                  </p>
                </div>

                {submitted && (
                  <div
                    role="status"
                    className="mt-5 flex items-center gap-2.5 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
                  >
                    <CheckIcon className="h-4 w-4 shrink-0" />
                    <span>
                      Draft ready! If your email client did not open, write directly to{' '}
                      <a href={`mailto:${personalInfo.email}`} className="underline">
                        {personalInfo.email}
                      </a>
                      .
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

