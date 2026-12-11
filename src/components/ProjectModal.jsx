import { useEffect, useRef } from 'react';
import { ArrowUpRightIcon, CloseIcon, CodeIcon } from './Icons';

/**
 * Accessible project detail modal:
 * - Focuses close button on open
 * - Traps Tab/Shift+Tab inside the dialog
 * - Closes on Escape or backdrop click
 * - Restores focus to the triggering element on close
 */
export default function ProjectModal({ project, onClose, returnFocusRef }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    // Lock background scroll
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into modal
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      // Restore focus to the card/button that opened the modal
      returnFocusRef?.current?.focus?.();
    };
  }, [project, onClose, returnFocusRef]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        className="animate-modal-in relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-editorial-lg sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
          <div>
            <span className="inline-block rounded-md bg-sand px-2.5 py-1 text-xs font-semibold text-primary">
              {project.category} • {project.role}
            </span>
            <h3
              id="modal-project-title"
              className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas text-ink transition-colors hover:border-primary/50 hover:text-primary"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-muted sm:text-base">
          <p className="text-ink">{project.fullDescription}</p>

          <div className="grid grid-cols-1 gap-4 rounded-xl border border-line bg-canvas p-5">
            <div>
              <h4 className="font-display text-xs font-bold uppercase tracking-wider text-accent">
                The Challenge
              </h4>
              <p className="mt-1 text-sm text-muted">{project.challenge}</p>
            </div>
            <div>
              <h4 className="font-display text-xs font-bold uppercase tracking-wider text-primary">
                The Solution
              </h4>
              <p className="mt-1 text-sm text-muted">{project.solution}</p>
            </div>
            <div>
              <h4 className="font-display text-xs font-bold uppercase tracking-wider text-ink">
                Outcome
              </h4>
              <p className="mt-1 text-sm text-muted">{project.outcome}</p>
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-muted">
              Tech Stack
            </h4>
            <ul className="mt-2 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-line bg-sand px-3 py-1 text-xs font-medium text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-95"
              >
                <span>Live Demo</span>
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-canvas px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary/50 hover:text-primary"
              >
                <CodeIcon className="h-4 w-4" />
                <span>Source Code</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-sm font-medium text-muted hover:text-ink"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

