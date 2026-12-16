import { featuredProject, pad, projects } from '../data/projects'
import { WHATSAPP_URL } from '../lib/contact'
import { ArrowDown, ArrowRight, ArrowUpRight } from './Icons'
import ProjectImage from './ProjectImage'

const STACK = ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase', 'Tailwind CSS']

export default function Hero({ onOpen }) {
  const feature = featuredProject

  return (
    <section className="hero page-width" id="top" aria-labelledby="hero-title">
      <div className="hero-top">
        <p className="hero-eyebrow">
          <span className="status-dot" aria-hidden="true" />
          Available for new projects
        </p>
        <p className="hero-eyebrow hero-eyebrow-right">
          Full-stack web developer <span className="sep">/</span> Lagos, Nigeria
        </p>
      </div>

      <div className="hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title">
            Web software
            <br />
            your business
            <br />
            can <em>run on.</em>
          </h1>
          <p className="hero-lead">
            I’m <strong>Salam Akapo</strong>, a full-stack developer in Lagos. I build e-commerce
            storefronts, management dashboards and school platforms — React and Next.js on the
            front, Node.js and PostgreSQL behind it.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-arrow-down" href="#work">
              View selected work <ArrowDown size={17} />
            </a>
            <a
              className="btn btn-outline"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Start a project <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <aside className="hero-feature" aria-label={`Featured case study: ${feature.title}`}>
          <div className="hero-plate-wrap">
            <button
              type="button"
              className="hero-plate"
              onClick={() => onOpen(feature)}
              aria-label={`Featured case: ${feature.title} — open case study`}
              aria-haspopup="dialog"
            >
              <ProjectImage
                project={feature}
                priority
                sizes="(min-width: 1160px) 540px, (min-width: 901px) 44vw, (min-width: 821px) 60vw, 94vw"
              />
              <span className="plate-tag">Featured case</span>
              <span className="plate-arrow" aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </button>
          </div>
          <div className="hero-feature-caption">
            <div>
              <span className="case-index">
                {pad(projects.findIndex((item) => item.id === feature.id) + 1)} / {projects.length}{' '}
                — {feature.category}
              </span>
              <strong>{feature.title}</strong>
              <p>{feature.type}</p>
            </div>
            <button
              type="button"
              className="text-link"
              onClick={() => onOpen(feature)}
              aria-haspopup="dialog"
            >
              Read case <ArrowRight size={15} />
            </button>
          </div>
        </aside>
      </div>

      <div className="hero-strip">
        <span className="mono-label hero-strip-label">Tools I build with</span>
        <ul className="stack-strip" aria-label="Core tools and technologies">
          {STACK.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <a className="hero-scroll" href="#work">
          Scroll to work <ArrowDown size={14} />
        </a>
      </div>
    </section>
  )
}
