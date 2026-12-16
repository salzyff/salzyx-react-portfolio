import { useEffect, useRef } from 'react'
import { pad, projects } from '../data/projects'
import { projectEnquiryLink } from '../lib/contact'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Close, GitHub, WhatsApp } from './Icons'
import ProjectImage from './ProjectImage'
import Status from './Status'

export default function CaseStudyDialog({ project, onClose, onSelect }) {
  const dialogRef = useRef(null)
  const shellRef = useRef(null)
  const titleRef = useRef(null)

  const index = Math.max(
    0,
    projects.findIndex((item) => item.id === project.id),
  )
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  // Open the native modal once and lock page scroll while it is open.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined
    const previousOverflow = document.documentElement.style.overflow
    if (typeof dialog.showModal === 'function' && !dialog.open) dialog.showModal()
    else dialog.setAttribute('open', '')
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
    }
  }, [])

  // Move to the top and announce the new project when paging through cases.
  useEffect(() => {
    if (shellRef.current) shellRef.current.scrollTop = 0
    titleRef.current?.focus({ preventScroll: true })
  }, [project.id])

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="case-dialog"
      aria-labelledby="case-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={handleBackdropClick}
    >
      <div className="case-shell" ref={shellRef}>
        <header className="case-bar">
          <div className="case-bar-label">
            <span className="case-bar-title">Case study</span>
            <span className="case-bar-sep" aria-hidden="true">
              /
            </span>
            <span>
              {project.number} of {pad(projects.length)}
            </span>
            <Status status={project.status} />
          </div>
          <button type="button" className="case-close" onClick={onClose} aria-label="Close case study">
            <Close size={20} />
          </button>
        </header>

        <div className="case-cover">
          <ProjectImage
            project={project}
            priority
            sizes="(min-width: 1000px) 960px, 100vw"
          />
        </div>

        <div className="case-body">
          <p className="case-kicker">
            {project.category} <span aria-hidden="true">/</span> {project.type}
          </p>
          <h2 id="case-title" ref={titleRef} tabIndex={-1}>
            {project.title}
          </h2>
          <p className="case-lead">{project.summary}</p>

          <div className="case-columns">
            <div className="case-main">
              <section aria-labelledby="case-problem">
                <h3 className="case-label" id="case-problem">
                  The problem
                </h3>
                <p>{project.problem}</p>
              </section>
              <section aria-labelledby="case-built">
                <h3 className="case-label" id="case-built">
                  What I built
                </h3>
                <ul className="case-list">
                  {project.built.map((item) => (
                    <li key={item}>
                      <Check size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
              {project.note && (
                <p className="case-note">
                  <span className="case-note-label">Good to know</span>
                  {project.note}
                </p>
              )}
            </div>

            <aside className="case-side" aria-label="Project facts and links">
              <div>
                <h3 className="case-label">Stack</h3>
                <ul className="tag-list" aria-label="Technologies used">
                  {project.tags.map((tag) => (
                    <li className="tag" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="case-facts">
                <div>
                  <dt>Type</dt>
                  <dd>{project.type}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>
                    <Status status={project.status} />
                  </dd>
                </div>
              </dl>

              <div className="case-links">
                {project.link ? (
                  <>
                    <a
                      className="btn btn-primary"
                      href={project.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.link.label} <ArrowUpRight size={16} />
                    </a>
                    <a
                      className="text-link"
                      href={projectEnquiryLink(project.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsApp size={15} /> Ask a question <ArrowUpRight size={14} />
                    </a>
                  </>
                ) : (
                  <a
                    className="btn btn-primary"
                    href={projectEnquiryLink(project.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsApp size={17} /> Ask me about this build
                  </a>
                )}
                {project.repository && (
                  <a
                    className="text-link"
                    href={`https://github.com/${project.repository}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitHub size={15} /> View source on GitHub <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </aside>
          </div>
        </div>

        <nav className="case-pager" aria-label="More case studies">
          <button
            type="button"
            className="pager-link pager-prev"
            onClick={() => onSelect(previous)}
          >
            <ArrowLeft size={17} />
            <span>
              <small>Previous</small>
              <strong>{previous.title}</strong>
            </span>
          </button>
          <button
            type="button"
            className="pager-link pager-next"
            onClick={() => onSelect(next)}
          >
            <span>
              <small>Next</small>
              <strong>{next.title}</strong>
            </span>
            <ArrowRight size={17} />
          </button>
        </nav>
      </div>
    </dialog>
  )
}
