import { ArrowRight, ArrowUpRight } from './Icons'
import ProjectImage from './ProjectImage'
import Status from './Status'

const ARCHIVE_SIZES = '(min-width: 1160px) 390px, (min-width: 981px) 31vw, (min-width: 641px) 46vw, 94vw'

export default function ArchiveCard({ project, index, onOpen }) {
  return (
    <article
      className="archive-card"
      data-reveal
      style={{ '--reveal-delay': `${(index % 3) * 55}ms` }}
    >
      <div className="archive-plate">
        <ProjectImage project={project} sizes={ARCHIVE_SIZES} />
        <span className="plate-arrow" aria-hidden="true">
          <ArrowUpRight size={17} />
        </span>
      </div>
      <div className="archive-body">
        <div className="archive-meta">
          <span>
            {project.number} / {project.category}
          </span>
          <Status status={project.status} />
        </div>
        <h4>
          <button
            type="button"
            className="title-button stretched-link"
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
          >
            {project.title}
          </button>
        </h4>
        <p className="archive-summary">{project.summary}</p>
        <div className="archive-foot">
          <ul className="tag-list" aria-label="Technologies">
            {project.tags.slice(0, 3).map((tag) => (
              <li className="tag" key={tag}>
                {tag}
              </li>
            ))}
          </ul>
          <span className="card-cta" aria-hidden="true">
            Details <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </article>
  )
}
