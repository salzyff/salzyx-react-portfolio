import { EMAIL, GITHUB_HANDLE, GITHUB_URL, WHATSAPP_URL } from '../lib/contact'
import { ArrowUp, ArrowUpRight, GitHub, WhatsApp } from './Icons'

const PAGE_LINKS = [
  { href: '#work', label: 'Selected work' },
  { href: '#capabilities', label: 'What I do' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="brand" href="#top">
              <span className="brand-mark" aria-hidden="true">
                S<span>.</span>
              </span>
              <span className="brand-text">
                <strong>Salam Akapo</strong>
                <small>Full-stack developer</small>
              </span>
              <span className="sr-only">— back to top</span>
            </a>
            <p className="footer-note">
              Web software your business can run on — built in Lagos, Nigeria, for the web.
            </p>
          </div>

          <div className="footer-cols">
            <nav className="footer-col" aria-label="Footer">
              <h3>Explore</h3>
              <ul>
                {PAGE_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="footer-col">
              <h3>Elsewhere</h3>
              <ul>
                <li>
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                    <GitHub size={15} /> GitHub / {GITHUB_HANDLE}
                    <ArrowUpRight size={13} />
                  </a>
                </li>
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <WhatsApp size={15} /> WhatsApp <ArrowUpRight size={13} />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${EMAIL}`}>
                    Email <ArrowUpRight size={13} />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-base">
          <span>© {year} Salam Akapo. All rights reserved.</span>
          <span>Designed and built by Salam Akapo.</span>
          <a className="footer-top-link" href="#top">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
