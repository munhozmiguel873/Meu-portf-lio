import { HERO_DATA } from '../data/portfolioData'
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from './Icons'
import { HeroVisual } from './VisualGraphics'

export function Hero() {
  return (
    <section
      id="inicio"
      className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24 lg:py-28"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
            {HERO_DATA.heading}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary sm:text-xl">
            {HERO_DATA.intro}
          </p>

          <div className="mt-8 border-y border-border-subtle py-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <ul
                aria-label="Principais tecnologias"
                className="flex flex-wrap items-center gap-x-5 gap-y-2"
              >
                {HERO_DATA.coreTechnologies.map((tech) => (
                  <li
                    key={tech}
                    className="flex items-center gap-2 text-sm font-medium text-text-primary"
                  >
                    <span
                      className="h-1.5 w-1.5 bg-text-secondary"
                      aria-hidden="true"
                    />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>

              <a
                href={HERO_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>github.com/munhozmiguel873</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projetos"
              className="inline-flex items-center gap-3 rounded-card bg-text-primary px-5 py-3 text-sm font-medium text-bg-primary transition-colors hover:bg-text-secondary"
            >
              <span>Projetos</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>

            <a
              href="#sobre"
              className="inline-flex items-center gap-3 rounded-card border border-border-strong px-5 py-3 text-sm font-medium text-text-primary transition-colors hover:border-text-primary"
            >
              <span>Sobre mim</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
