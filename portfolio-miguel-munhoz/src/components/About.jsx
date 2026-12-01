import {
  ABOUT_DATA,
  HERO_DATA,
  OBJECTIVES_DATA,
  TECH_STACK_DATA,
} from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section
      id="sobre"
      className="border-t border-border-subtle"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
        <SectionHeading index="01" title={ABOUT_DATA.title} />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-text-secondary sm:text-lg">
              {ABOUT_DATA.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="space-y-3 border-t border-border-subtle pt-8">
              {HERO_DATA.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-text-primary sm:text-base"
                >
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-text-secondary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-card border border-border-subtle bg-bg-surface p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold tracking-tight text-text-primary">
                {OBJECTIVES_DATA.title}
              </h3>

              <ul className="mt-6 divide-y divide-border-subtle">
                {OBJECTIVES_DATA.items.map((objective, idx) => (
                  <li
                    key={objective}
                    className="flex items-baseline gap-4 py-3.5 first:pt-0 last:pb-0 text-sm leading-relaxed text-text-secondary sm:text-base"
                  >
                    <span className="font-display text-xs text-text-secondary">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-text-primary">{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-border-subtle pt-16">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            {TECH_STACK_DATA.title}
          </h3>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {TECH_STACK_DATA.groups.map((group) => (
              <div
                key={group.title}
                className="rounded-card border border-border-subtle bg-bg-surface p-6"
              >
                <h4 className="font-display text-base font-semibold text-text-primary">
                  {group.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="flex items-center gap-2.5 text-sm text-text-secondary"
                    >
                      <span
                        className="h-1 w-1 bg-text-secondary"
                        aria-hidden="true"
                      />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
