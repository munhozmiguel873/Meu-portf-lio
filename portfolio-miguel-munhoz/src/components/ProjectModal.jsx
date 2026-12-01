import { useEffect, useRef } from 'react'
import { ArrowUpRightIcon, CloseIcon, GitHubIcon } from './Icons'
import { ProjectVisual } from './VisualGraphics'

export function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined

    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus()
      }
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg-primary/90 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-card border border-border-strong bg-bg-surface"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border-subtle px-6 py-4">
          <span className="font-display text-xs tracking-[0.2em] text-text-secondary">
            {project.index}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do projeto"
            className="inline-flex items-center gap-2 border border-border-subtle px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-text-primary"
          >
            <span>Fechar</span>
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="aspect-[16/9] w-full border-b border-border-subtle">
          <ProjectVisual type={project.visualType} alt={project.visualAlt} />
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl"
            >
              {project.title}
            </h3>
            {project.note && (
              <p className="mt-2 text-sm text-text-secondary">{project.note}</p>
            )}
          </div>

          <dl className="space-y-4 border-t border-border-subtle pt-6 text-sm leading-relaxed sm:text-base">
            <div>
              <dt className="font-semibold text-text-primary">O que é:</dt>
              <dd className="mt-1 text-text-secondary">{project.whatIs}</dd>
            </div>
            <div>
              <dt className="font-semibold text-text-primary">
                {project.participationLabel}
              </dt>
              <dd className="mt-1 text-text-secondary">
                {project.participation}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-text-primary">Tecnologias:</dt>
              <dd className="mt-1 text-text-secondary">
                {project.technologies}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-4 border-t border-border-subtle pt-6">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-card bg-text-primary px-5 py-2.5 text-sm font-medium text-bg-primary transition-colors hover:bg-text-secondary"
            >
              <span>Link</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>

            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-card border border-border-strong px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-text-primary"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>Código</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
