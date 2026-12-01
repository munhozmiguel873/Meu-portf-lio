import { useState } from 'react'
import { PROJECTS_DATA } from '../data/portfolioData'
import { ProjectCard } from './ProjectCard'
import { ProjectModal } from './ProjectModal'
import { SectionHeading } from './SectionHeading'

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projetos" className="border-t border-border-subtle">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
        <SectionHeading index="02" title={PROJECTS_DATA.title} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PROJECTS_DATA.items.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
