import { lazy, Suspense } from 'react';
import { useRouter } from './hooks/useRouter';
import DataRain from '@/components/ui/data-rain';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ExperienceTimeline from './components/ExperienceTimeline';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

const ServicesPage = lazy(() => import('./components/ServicesPage'));
const CaseStudiesPage = lazy(() => import('./components/CaseStudiesPage'));
const BlogPage = lazy(() => import('./components/BlogPage'));
const NotFoundPage = lazy(() => import('./components/NotFoundPage'));

export default function App() {
  const { path, navigate } = useRouter();
  const particleCount =
    typeof window !== 'undefined' && window.innerWidth < 768 ? 900 : 1600;

  const renderPage = () => {
    if (path === '/' || path === '') {
      return (
        <>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <ExperienceTimeline />
          <Testimonials />
          <Contact />
        </>
      );
    }

    if (path === '/services') {
      return <ServicesPage onNavigate={navigate} />;
    }

    if (path === '/case-studies') {
      return <CaseStudiesPage onNavigate={navigate} />;
    }

    if (path === '/blog') {
      return <BlogPage onNavigate={navigate} />;
    }

    if (path.startsWith('/blog/')) {
      const slug = path.slice('/blog/'.length);
      return <BlogPage slug={slug} onNavigate={navigate} />;
    }

    return <NotFoundPage path={path} onNavigate={navigate} />;
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-canvas/90 text-ink dark:bg-canvas/60">
      {/* Fluid blue-and-black DataRain background (tuned particle count for smooth 60fps) */}
      <div className="opacity-15 transition-opacity duration-500 dark:opacity-100">
        <DataRain
          fullscreen
          count={particleCount}
          palette={{
            calm: '#1d4ed8',
            mid: '#38bdf8',
            hot: '#93c5fd',
          }}
        />
      </div>

      {/* Accessible skip link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-canvas"
      >
        Skip to main content
      </a>

      <div className="relative z-10">
        <Navbar currentPath={path} onNavigate={navigate} />

        <main id="main-content">
          <Suspense
            fallback={
              <div className="flex min-h-[60vh] items-center justify-center text-sm text-muted">
                Loading…
              </div>
            }
          >
            {renderPage()}
          </Suspense>
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </div>
  );
}
