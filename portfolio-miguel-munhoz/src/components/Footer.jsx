import { ArrowUpIcon } from './Icons'

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-primary">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-text-secondary sm:flex-row sm:items-center sm:px-8">
        <p>Miguel Dos Santos Munhoz</p>

        <a
          href="#inicio"
          className="inline-flex items-center gap-2 font-medium text-text-secondary transition-colors hover:text-text-primary"
        >
          <span>Início</span>
          <ArrowUpIcon className="h-4 w-4" />
        </a>
      </div>
    </footer>
  )
}
