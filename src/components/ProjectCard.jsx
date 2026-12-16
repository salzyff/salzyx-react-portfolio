import { ArrowRight, ArrowUpRight } from './Icons'
import ProjectImage from './ProjectImage'
import Status from './Status'

const CARD_SIZES = '(min-width: 1160px) 590px, (min-width: 861px) 46vw, (min-width: 641px) 90vw, 94vw'

export default function ProjectCard({ project, index, onOpen }) {
  return (
    <article
      className="project-card"
      data-reveal
      style={{ '--reveal-delay': `${(index % 4) * 55}ms` }}
    >
      <div className="card-plate">
        <ProjectImage project={project} sizes={CARD_SIZES} />
        <span className="plate-arrow" aria-hidden="true">
          <ArrowUpRight size={20} />
        </span>
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span className="case-index">
            {project.number} / {project.category}
          </span>
          <Status status={project.status} />
        </div>
        <h3>
          <button
            type="button"
            className="title-button stretched-link"
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
          >
            {project.title}
          </button>
        </h3>
        <p className="card-summary">{project.summary}</p>
        <div className="card-foot">
          <ul className="tag-list" aria-label="Technologies">
            {project.tags.slice(0, 4).map((tag) => (
              <li className="tag" key={tag}>
                {tag}
              </li>
            ))}
          </ul>
          <span className="card-cta" aria-hidden="true">
            Case study <ArrowRight size={15} />
          </span>
        </div>
      </div>
    </article>
  )
}
