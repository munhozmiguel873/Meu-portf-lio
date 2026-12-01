import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from './Icons'
import { ProjectVisual } from './VisualGraphics'

export function ProjectCard({ project, onSelect }) {
  return (
    <article className="flex flex-col rounded-card border border-border-subtle bg-bg-surface transition-colors hover:border-border-strong">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="group flex flex-1 flex-col text-left focus-visible:outline-offset-[-2px]"
      >
        <div className="aspect-[16/10] w-full overflow-hidden border-b border-border-subtle">
          <ProjectVisual type={project.visualType} alt={project.visualAlt} />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-xs tracking-[0.2em] text-text-secondary">
              {project.index}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary transition-colors group-hover:text-text-primary">
              <span>Detalhes</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </span>
          </div>

          <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-text-primary">
            {project.title}
          </h3>

          {project.note && (
            <p className="mt-1.5 text-xs text-text-secondary">{project.note}</p>
          )}

          <p className="mt-3 text-sm leading-relaxed text-text-secondary">
            {project.whatIs}
          </p>
        </div>
      </button>

      <div className="flex items-center justify-between border-t border-border-subtle px-6 py-4 text-xs font-medium">
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-text-primary transition-colors hover:text-text-secondary"
        >
          <span>Link</span>
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </a>

        <a
          href={project.code}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-text-secondary transition-colors hover:text-text-primary"
        >
          <GitHubIcon className="h-3.5 w-3.5" />
          <span>Código</span>
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  )
}
