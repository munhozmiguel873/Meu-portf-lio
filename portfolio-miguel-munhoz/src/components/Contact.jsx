import { CONTACT_DATA } from '../data/portfolioData'
import { ArrowUpRightIcon } from './Icons'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  return (
    <section id="contato" className="border-t border-border-subtle">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
        <SectionHeading index="03" title={CONTACT_DATA.title} />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-display text-2xl font-medium leading-snug tracking-tight text-text-primary sm:text-3xl">
              {CONTACT_DATA.closingText}
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-border-subtle border-y border-border-subtle">
              {CONTACT_DATA.channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noopener noreferrer' : undefined}
                    className="group flex flex-col gap-2 py-5 transition-colors sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="text-sm font-medium text-text-secondary">
                      {channel.label}
                    </span>
                    <span className="inline-flex items-center gap-2 text-base font-medium text-text-primary transition-colors group-hover:text-text-secondary">
                      <span className="break-all">{channel.value}</span>
                      <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
