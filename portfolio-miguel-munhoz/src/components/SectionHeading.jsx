export function SectionHeading({ index, title }) {
  return (
    <div className="mb-10 sm:mb-14 flex flex-col gap-3 border-b border-border-subtle pb-6">
      <span className="font-display text-xs tracking-[0.2em] uppercase text-text-secondary">
        {index}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-text-primary">
        {title}
      </h2>
    </div>
  )
}
