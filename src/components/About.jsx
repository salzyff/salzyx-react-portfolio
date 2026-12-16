import { useRef } from 'react'
import { useReveal } from '../hooks'
import { buildSrcSet } from '../lib/images'
import { EMAIL, GITHUB_URL } from '../lib/contact'
import { ArrowUpRight, Asterisk, GitHub, Mail } from './Icons'

const TOOLBOX = [
  { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vite'] },
  { label: 'Backend & data', items: ['Node.js', 'PostgreSQL', 'Supabase', 'REST APIs'] },
  { label: 'Auth & access', items: ['Supabase Auth', 'Role-based access', 'Row-level security', 'Audit logging'] },
  { label: 'Commerce & interaction', items: ['Paystack integration', 'Storefront UX', 'Three.js', 'Gemini API'] },
]

const PORTRAIT_WIDTHS = [480, 720, 900]
const portraitBase = '/images/portrait'

export default function About() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  return (
    <section className="about" id="about" aria-labelledby="about-title" ref={sectionRef}>
      <div className="page-width about-grid">
        <div className="about-visual" data-reveal>
          <div className="portrait-offset">
            <div className="portrait-frame">
              <picture>
                <source
                  type="image/avif"
                  srcSet={buildSrcSet(portraitBase, 'avif', PORTRAIT_WIDTHS)}
                  sizes="(min-width: 901px) 340px, (min-width: 561px) 300px, 70vw"
                />
                <source
                  type="image/webp"
                  srcSet={buildSrcSet(portraitBase, 'webp', PORTRAIT_WIDTHS)}
                  sizes="(min-width: 901px) 340px, (min-width: 561px) 300px, 70vw"
                />
                <img
                  src={`${portraitBase}-900.jpg`}
                  alt="Salam Akapo, full-stack web developer"
                  width="900"
                  height="1125"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
          </div>
          <p className="portrait-caption">
            <span>
              <Asterisk size={12} /> Salam Akapo
            </span>
            <span>Lagos, Nigeria · GMT+1</span>
          </p>
        </div>

        <div className="about-copy">
          <p className="section-eyebrow">
            <span className="num">03</span> About
          </p>
          <h2 className="section-title" id="about-title" data-reveal>
            I care about what happens <em>after the first click.</em>
          </h2>
          <p className="about-lead" data-reveal>
            I’m Salam Akapo, a full-stack developer based in Lagos, Nigeria. I help businesses and
            founders turn a rough idea into web software people can actually use — not just a
            polished page, but the working parts underneath it.
          </p>
          <p data-reveal>
            My work spans fashion and food storefronts, a school CBT platform that keeps exams
            running on a local network, and Tallyra and Sellora — business and commerce management
            products I’m building on a shared, multi-tenant backend.
          </p>
          <p data-reveal>
            I like the whole process: getting a fuzzy idea into focus, making the interface feel
            right, and figuring out how the parts fit together — from the data model and
            permissions to the last responsive breakpoint.
          </p>

          <div className="toolbox" data-reveal>
            {TOOLBOX.map((group) => (
              <div className="tool-group" key={group.label}>
                <h3>{group.label}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="about-actions" data-reveal>
            <a
              className="btn btn-ink"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHub size={17} /> See what I’m building on GitHub
            </a>
            <a className="text-link" href={`mailto:${EMAIL}`}>
              <Mail size={15} /> {EMAIL} <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
