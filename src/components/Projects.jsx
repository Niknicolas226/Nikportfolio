import { useCallback, useEffect, useRef, useState } from 'react';
import { projectCategories, projects, socialLinks } from '../data/portfolio';
import GlassFolder from '@/components/ui/glass-folder-cards';
import { ArrowUpRightIcon, CodeIcon } from './Icons';
import ProjectModal from './ProjectModal';
import SectionReveal from './SectionReveal';

const ART_CYCLE = ['ember', 'verdant', 'aurora', 'dusk', 'glacier'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false
  );
  const [folderWidth, setFolderWidth] = useState(() =>
    typeof window !== 'undefined' ? Math.min(310, Math.max(252, window.innerWidth - 48)) : 310
  );
  const returnFocusRef = useRef(null);

  // Keep GlassFolder width responsive down to 320px screens
  useEffect(() => {
    const onResize = () => {
      setFolderWidth(Math.min(310, Math.max(252, window.innerWidth - 48)));
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Keep GlassFolder tone synced with the site's light/dark mode toggle
  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      setIsDark(root.classList.contains('dark'));
    });
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const handleOpenProject = useCallback((project, triggerElement) => {
    returnFocusRef.current = triggerElement;
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const github = socialLinks.find((s) => s.name === 'GitHub' && s.url);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-section">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                Selected Work
              </p>
              <h2
                id="projects-heading"
                className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl"
              >
                Projects I&apos;ve built
              </h2>
              <p className="mt-3 text-base text-muted">
                Hover a folder to peek inside, click to fan out its files, or open the case study for the full breakdown.
              </p>
            </div>

            {/* Category Filter Buttons */}
            <div
              role="group"
              aria-label="Filter projects by category"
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

        {/* Glass Folder Project Grid */}
        <div
          key={activeCategory}
          className="mt-12 grid animate-fade-up grid-cols-1 justify-items-center gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredProjects.map((project, idx) => {
            const artPreset = ART_CYCLE[idx % ART_CYCLE.length];
            const folderFiles = [
              {
                name: 'Tech Stack',
                meta: project.tech.slice(0, 2).join(' · '),
              },
              ...(project.liveUrl
                ? [
                    {
                      name: 'Live Demo',
                      meta: 'Deployed App',
                      art: ART_CYCLE[(idx + 2) % ART_CYCLE.length],
                      href: project.liveUrl,
                    },
                  ]
                : []),
              ...(project.repoUrl
                ? [
                    {
                      name: 'Source Code',
                      meta: 'GitHub Repo',
                      href: project.repoUrl,
                    },
                  ]
                : []),
              {
                name: 'Case Study',
                meta: project.role,
                art: artPreset,
              },
            ];

            const menuItems = [
              {
                label: 'Read Case Study',
                onSelect: () => handleOpenProject(project, document.activeElement),
              },
              ...(project.repoUrl
                ? [
                    {
                      label: 'Open GitHub Repo',
                      onSelect: () => window.open(project.repoUrl, '_blank', 'noopener,noreferrer'),
                    },
                  ]
                : []),
              ...(project.liveUrl
                ? [
                    {
                      label: 'Open Live Demo',
                      onSelect: () => window.open(project.liveUrl, '_blank', 'noopener,noreferrer'),
                    },
                  ]
                : []),
            ];

            return (
              <article key={project.id} className="flex w-full max-w-[320px] flex-col items-center">
                <GlassFolder
                  label={project.title}
                  meta={`${project.category} · ${project.tech[0]}`}
                  tone={isDark ? 'dark' : 'light'}
                  art={artPreset}
                  seed={idx * 7 + 3}
                  width={folderWidth}
                  action="more"
                  appearDelay={idx * 90}
                  files={folderFiles}
                  menu={menuItems}
                  onFileSelect={(file) => {
                    if (!file.href) {
                      handleOpenProject(project, document.activeElement);
                    }
                  }}
                />

                {/* Compact summary & direct links below each folder */}
                <div className="mt-4 w-full px-1">
                  <p className="line-clamp-2 text-sm leading-relaxed text-muted">
                    {project.shortDescription}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold">
                    <div className="flex items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-primary hover:underline"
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
                          className="inline-flex items-center gap-1 text-muted hover:text-ink hover:underline"
                        >
                          <CodeIcon className="h-3.5 w-3.5" />
                          <span>Repo</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleOpenProject(project, e.currentTarget)}
                      className="text-accent hover:underline"
                    >
                      Case study →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Link to full GitHub repositories */}
        {github && (
          <div className="mt-14 flex justify-center">
            <a
              href={`${github.url}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary/50 hover:text-primary"
            >
              <span>View all repositories on GitHub</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseModal}
        returnFocusRef={returnFocusRef}
      />
    </section>
  );
}
