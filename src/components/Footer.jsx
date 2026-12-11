import { personalInfo, socialLinks } from '../data/portfolio';
import { ArrowUpIcon } from './Icons';

const PAGE_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Case Studies', to: '/case-studies' },
  { label: 'Blog', to: '/blog' },
];

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-line bg-canvas py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-ink">
            {personalInfo.name}
          </p>
          <p className="mt-1 text-xs text-muted">
            &copy; {currentYear} {personalInfo.name}. Built with React &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          {/* Page Links */}
          <ul className="flex items-center gap-4 border-r border-line pr-5 text-xs font-medium text-muted">
            {PAGE_LINKS.map((item) => (
              <li key={item.to}>
                <a
                  href={item.to}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.(item.to);
                  }}
                  className="transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Social Links */}
          <ul className="flex items-center gap-4 text-xs font-medium text-muted">
            {socialLinks
              .filter((s) => Boolean(s.url))
              .map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-primary"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
          </ul>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-primary/50 hover:text-primary"
          >
            <span>Top</span>
            <ArrowUpIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
