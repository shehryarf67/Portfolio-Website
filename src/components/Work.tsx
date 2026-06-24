import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { Reveal } from './Reveal'

export function Work() {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">Selected work</span>
          <h2>Things I've built</h2>
        </Reveal>
        <Reveal variant="stagger" className="grid">
          {projects.map((project) => (
            <ProjectCard key={project.n} project={project} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
