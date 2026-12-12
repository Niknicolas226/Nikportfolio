import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, domMax, m } from 'motion/react';
import { BookOpen, Briefcase, FolderGit2, Layers, Mail, User } from 'lucide-react';
import LiquidNavbar, { NimbusIcons } from '@/components/ui/liquid-glass-navbar';
import { personalInfo } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from './Icons';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';

const HOME_SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];

const LIQUID_ITEMS = [
  { label: 'Home', href: '/', icon: NimbusIcons.home, fx: 'glow', sectionId: 'hero' },
  { label: 'About', href: '/#about', icon: <User className="h-[17px] w-[17px]" />, fx: 'wave', sectionId: 'about' },
  { label: 'Projects', href: '/#projects', icon: <FolderGit2 className="h-[17px] w-[17px]" />, fx: 'drop', sectionId: 'projects' },
  { label: 'Services', href: '/services', icon: <Briefcase className="h-[17px] w-[17px]" />, fx: 'pop', route: '/services' },
  { label: 'Cases', href: '/case-studies', icon: <Layers className="h-[17px] w-[17px]" />, fx: 'spin', route: '/case-studies' },
  { label: 'Blog', href: '/blog', icon: <BookOpen className="h-[17px] w-[17px]" />, fx: 'pop', route: '/blog' },
  { label: 'Contact', href: '/#contact', icon: <Mail className="h-[17px] w-[17px]" />, fx: 'plane', sectionId: 'contact' },
];

export default function Navbar({ currentPath = '/', onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : true
  );
  const progressRef = useRef(null);
  const activeSection = useActiveSection(HOME_SECTION_IDS);

  // Sync LiquidNavbar tone with light/dark mode
  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      setIsDark(root.classList.contains('dark'));
    });
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // Update top reading-progress hairline without React re-renders
  useEffect(() => {
    let raf = 0;
    const updateScroll = () => {
      raf = 0;
      const y = window.scrollY;
      if (progressRef.current) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [currentPath]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const activeIndex = useMemo(() => {
    const routeIdx = LIQUID_ITEMS.findIndex(
      (item) => item.route && (currentPath === item.route || currentPath.startsWith(`${item.route}/`))
    );
    if (routeIdx !== -1) return routeIdx;

    if (currentPath === '/') {
      const secIdx = LIQUID_ITEMS.findIndex((item) => item.sectionId === activeSection);
      if (secIdx !== -1) return secIdx;
      return 0;
    }

    return 0;
  }, [currentPath, activeSection]);

  const handleLinkClick = (e, to) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate?.(to);
  };

  return (
    <LazyMotion features={domMax}>
      <header className="sticky top-0 z-40 w-full px-3 pt-2.5 sm:px-6 lg:px-8">
        {/* Top reading-progress bar */}
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          {/* Brand / Logo */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-2xl border border-line/70 bg-surface/75 px-3 py-1.5 font-display text-sm font-bold tracking-tight text-ink backdrop-blur-md transition-colors hover:border-primary/45 sm:text-base"
          >
            <BrandLogo className="h-9 w-9 shrink-0 shadow-[0_0_20px_-6px_rgba(56,189,248,0.55)] transition-transform duration-200 group-hover:scale-105" />
            <span className="flex flex-col leading-none">
              <span className="truncate">{personalInfo.name}</span>
              <span className="mt-0.5 hidden text-[10px] font-medium tracking-wider text-muted sm:block">
                AI &amp; Backend
              </span>
            </span>
          </a>

          {/* Nimbus Liquid Glass Navbar (Desktop) */}
          <div className="relative hidden lg:block">
            <span
              ref={progressRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-0 z-20 h-[2px] origin-left rounded-full bg-gradient-to-r from-primary via-accent to-primary opacity-80"
              style={{ transform: 'scaleX(0)' }}
            />
            <LiquidNavbar
              items={LIQUID_ITEMS}
              active={activeIndex}
              tone={isDark ? 'dark' : 'light'}
              onChange={(_, item) => {
                if (item.href) onNavigate?.(item.href);
              }}
            />
          </div>

          {/* Right Controls: Theme Toggle + Mobile Menu Button */}
          <div className="flex items-center gap-2 rounded-2xl border border-line/70 bg-surface/75 p-1.5 backdrop-blur-md">
            <ThemeToggle />
            <a
              href="/#contact"
              onClick={(e) => handleLinkClick(e, '/#contact')}
              className="hidden items-center gap-1 rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-canvas shadow-sm transition-transform hover:-translate-y-0.5 sm:inline-flex lg:hidden xl:inline-flex"
            >
              <span>Hire Me</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-canvas text-ink transition-colors hover:border-primary/50 hover:text-primary lg:hidden"
            >
              {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <m.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-primary/25 bg-surface/95 p-3 shadow-editorial-lg backdrop-blur-xl lg:hidden"
            >
              <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {LIQUID_ITEMS.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                          active
                            ? 'bg-primary text-canvas'
                            : 'bg-canvas/60 text-muted hover:bg-sand hover:text-ink'
                        }`}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-2.5 border-t border-line pt-2.5 sm:hidden">
                <a
                  href="/#contact"
                  onClick={(e) => handleLinkClick(e, '/#contact')}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-canvas"
                >
                  <span>Hire Me</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </header>
    </LazyMotion>
  );
}
