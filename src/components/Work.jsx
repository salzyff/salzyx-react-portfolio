import { useMemo, useRef, useState } from 'react'
import { categories, leadProject, pad, projects } from '../data/projects'
import { useReveal } from '../hooks'
import ArchiveCard from './ArchiveCard'
import { ArrowRight, ArrowUpRight, Check, Close, Search } from './Icons'
import ProjectCard from './ProjectCard'
import ProjectImage from './ProjectImage'
import Status from './Status'

const LEAD_SIZES = '(min-width: 1160px) 690px, (min-width: 901px) 56vw, 94vw'

const searchableText = (project) =>
  [
    project.title,
    project.type,
    project.category,
    project.summary,
    project.problem,
    project.status.label,
    project.tags.join(' '),
    project.built.join(' '),
  ]
    .join(' ')
    .toLowerCase()

export default function Work({ onOpen }) {
  const [filter, setFilter] = useState('All work')
  const [search, setSearch] = useState('')
  const workRef = useRef(null)
  const inputRef = useRef(null)

  const query = search.trim().toLowerCase()
  const visible = useMemo(
    () =>
      projects.filter(
        (project) =>
          (filter === 'All work' || project.category === filter) &&
          searchableText(project).includes(query),
      ),
    [filter, query],
  )

  useReveal(workRef, [filter, search])

  const showLead = filter === 'All work' && query === ''
  const lead = showLead ? leadProject : null
  const rest = lead ? visible.filter((project) => project.id !== lead.id) : visible
  const featured = rest.filter((project) => project.featured)
  const archive = rest.filter((project) => !project.featured)

  const reset = () => {
    setFilter('All work')
    setSearch('')
    inputRef.current?.focus()
  }

  const countFor = (category) =>
    category === 'All work'
      ? projects.length
      : projects.filter((project) => project.category === category).length

  return (
    <section className="work page-width" id="work" aria-labelledby="work-title" ref={workRef}>
      <div className="section-head">
        <div>
          <p className="section-eyebrow">
            <span className="num">01</span> Selected work
            <span className="eyebrow-count">
              {pad(projects.filter((project) => project.featured).length)} featured / {projects.length}{' '}
              total
            </span>
          </p>
          <h2 className="section-title" id="work-title">
            <span className="line">Designed to be seen.</span>
            <span className="line">
              Built to be <em>used.</em>
            </span>
          </h2>
        </div>
        <p className="section-intro">
          Commerce, school and business software — live products, platforms in development and a
          few experiments. Open a case study for the problem, the build and the stack.
        </p>
      </div>

      <div className="work-controls">
        <div className="filters" role="group" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className="filter"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
              <sup>{pad(countFor(category))}</sup>
            </button>
          ))}
        </div>
        <div className="search">
          <Search size={17} />
          <input
            ref={inputRef}
            id="project-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && search) {
                event.preventDefault()
                setSearch('')
              }
            }}
            placeholder="Search projects or stacks"
            aria-label="Search projects by name, description or technology"
            autoComplete="off"
            spellCheck="false"
          />
          <button
            type="button"
            className="search-clear"
            onClick={() => {
              setSearch('')
              inputRef.current?.focus()
            }}
            aria-label="Clear search"
            hidden={!search}
          >
            <Close size={15} />
          </button>
        </div>
      </div>

      <p className="work-result" aria-live="polite">
        Showing <strong>{visible.length}</strong> of {projects.length} projects
        {filter !== 'All work' ? ` in ${filter}` : ''}
        {query ? ` matching “${search.trim()}”` : ''}
      </p>

      {lead && (
        <article className="lead-case" data-reveal>
          <div className="lead-visual">
            <ProjectImage project={lead} sizes={LEAD_SIZES} />
          </div>
          <div className="lead-copy">
            <div className="case-meta">
              <span className="case-index">{lead.number} / Featured build</span>
              <Status status={lead.status} />
            </div>
            <p className="lead-type">{lead.type}</p>
            <h3>
              <button
                type="button"
                className="title-button stretched-link"
                onClick={() => onOpen(lead)}
                aria-haspopup="dialog"
              >
                {lead.title}
              </button>
            </h3>
            <p className="lead-summary">{lead.summary}</p>
            <ul className="lead-points">
              {lead.built.slice(0, 3).map((item) => (
                <li key={item}>
                  <Check size={15} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <ul className="tag-list" aria-label="Technologies">
              {lead.tags.map((tag) => (
                <li className="tag" key={tag}>
                  {tag}
                </li>
              ))}
            </ul>
            <div className="lead-actions">
              <span className="text-link lead-cue" aria-hidden="true">
                Read the case study <ArrowRight size={16} />
              </span>
              {lead.link && (
                <a
                  className="text-link lead-live"
                  href={lead.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {lead.link.label} <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </div>
        </article>
      )}

      {featured.length > 0 && (
        <div className={`featured-grid${lead ? '' : ' is-first'}`}>
          {featured.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} onOpen={onOpen} />
          ))}
        </div>
      )}

      {archive.length > 0 && (
        <section
          className={`archive-section${lead || featured.length > 0 ? '' : ' is-first'}`}
          aria-labelledby="archive-title"
        >
          <div className="archive-head">
            <div>
              <p className="section-eyebrow">
                <span className="num">Archive</span> More builds
              </p>
              <h3 id="archive-title">Brand sites, tools and experiments.</h3>
            </div>
            <p>
              A closer look at the other products, storefronts and ideas I’ve designed and built.
            </p>
          </div>
          <div className="archive-grid">
            {archive.map((project, index) => (
              <ArchiveCard key={project.id} project={project} index={index} onOpen={onOpen} />
            ))}
          </div>
        </section>
      )}

      {visible.length === 0 && (
        <div className="empty-state" role="status">
          <p className="empty-title">Nothing matches that search.</p>
          <p>Try a different project name, technology or category.</p>
          <button type="button" className="btn btn-outline" onClick={reset}>
            Show all projects <ArrowRight size={16} />
          </button>
        </div>
      )}

      <div className="work-footnote">
        <p>
          <span className="mono-label">Working on something similar?</span>
          Tell me what you’re building and we can scope the first version.
        </p>
        <a className="text-link" href="#contact">
          Start a conversation <ArrowRight size={15} />
        </a>
      </div>
    </section>
  )
}
