import { useRef } from 'react'
import { useReveal } from '../hooks'

const CAPABILITIES = [
  {
    number: '01',
    title: 'Web applications',
    copy: 'Portals, dashboards and internal tools where complex work has to feel straightforward — for the people using it every day and the people running it behind the scenes.',
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    number: '02',
    title: 'Commerce & storefronts',
    copy: 'Product catalogues, cart and checkout flows, and storefronts that carry a brand properly on every screen — from the first product view to the order enquiry.',
    stack: ['Storefront UX', 'Cart & checkout', 'Paystack-ready flows', 'WhatsApp commerce'],
  },
  {
    number: '03',
    title: 'Business & school systems',
    copy: 'Management software and CBT platforms that replace scattered records and manual exam routines with one dependable system, online or on a local network.',
    stack: ['CBT & assessment', 'Sales & inventory', 'Records & reporting', 'LAN delivery'],
  },
  {
    number: '04',
    title: 'Backend & data',
    copy: 'The part users never see: data models, APIs, authentication and permissions that keep the product consistent, secure and ready to grow.',
    stack: ['Node.js', 'PostgreSQL', 'Supabase', 'Auth & RBAC', 'Row-level security'],
  },
]

const PROCESS = [
  {
    number: '01',
    title: 'Scope',
    copy: 'We define the workflow, users, constraints and what a successful first version looks like.',
  },
  {
    number: '02',
    title: 'Interface',
    copy: 'I map the screens and interactions, so the important decisions happen before production code.',
  },
  {
    number: '03',
    title: 'Build',
    copy: 'Front end, backend, data and permissions are built and tested together as one system.',
  },
  {
    number: '04',
    title: 'Handover',
    copy: 'Deploy, document and walk through the product so your team can run it with confidence.',
  },
]

export default function Capabilities() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  return (
    <section
      className="capabilities section-dark"
      id="capabilities"
      aria-labelledby="capabilities-title"
      ref={sectionRef}
    >
      <div className="page-width">
        <div className="section-head">
          <div>
            <p className="section-eyebrow">
              <span className="num">02</span> What I do
            </p>
            <h2 className="section-title" id="capabilities-title">
              From the first screen
              <br />
              to the <em>database.</em>
            </h2>
          </div>
          <p className="section-intro">
            I work across the whole build — the interface someone sees and the data, permissions
            and logic underneath it. Most of my work falls into four areas.
          </p>
        </div>

        <div className="cap-grid">
          {CAPABILITIES.map((item) => (
            <article className="cap-item" key={item.number} data-reveal>
              <span className="cap-num">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <ul className="cap-tags" aria-label={`${item.title} tools and skills`}>
                {item.stack.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="process">
          <div className="process-head">
            <h3>How a project runs</h3>
            <p>Four stages, from the first conversation to handover.</p>
          </div>
          <ol className="process-list">
            {PROCESS.map((step) => (
              <li className="process-step" key={step.number} data-reveal>
                <span className="process-num">{step.number}</span>
                <h4>{step.title}</h4>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
