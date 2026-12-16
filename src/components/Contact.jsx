import { useRef } from 'react'
import { useReveal } from '../hooks'
import { EMAIL, GITHUB_URL, WHATSAPP_URL } from '../lib/contact'
import { ArrowUpRight, Mail, WhatsApp } from './Icons'

export default function Contact() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title" ref={sectionRef}>
      <div className="page-width">
        <div className="contact-top">
          <p className="section-eyebrow">
            <span className="num">04</span> Contact
          </p>
          <p className="contact-status">
            <span className="status-dot" aria-hidden="true" /> Open to new projects
          </p>
        </div>

        <div className="contact-grid">
          <h2 id="contact-title" data-reveal>
            Good software
            <br />
            starts with a
            <br />
            <em>conversation.</em>
          </h2>
          <div className="contact-side" data-reveal>
            <p>
              Have a storefront, dashboard or platform in mind? Tell me what you’re building — the
              rough version is fine. I’ll come back with honest thoughts on scope, approach and
              whether I’m the right fit.
            </p>
            <div className="contact-actions">
              <a
                className="btn btn-paper btn-lg"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsApp size={19} /> Message me on WhatsApp <ArrowUpRight size={18} />
              </a>
              <a className="btn btn-ghost-light btn-lg" href={`mailto:${EMAIL}`}>
                <Mail size={18} /> {EMAIL}
              </a>
            </div>
            <p className="contact-alt">
              Or see the code on{' '}
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight size={13} />
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
