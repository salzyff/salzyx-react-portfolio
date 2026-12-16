/**
 * Typographic cover for projects that are still in development and do not
 * have a real screenshot yet. It is deliberately a title plate, not a mock UI.
 */
export default function ProjectCover({ cover, className = '' }) {
  return (
    <div
      className={`product-cover product-cover--${cover.theme} ${className}`.trim()}
      role="img"
      aria-label={`${cover.wordmark}: ${cover.tagline} (typographic project cover)`}
    >
      <div className="cover-top">
        <span>{cover.eyebrow}</span>
        <span className="cover-status">In development</span>
      </div>
      <div className="cover-body">
        <span className="cover-wordmark">{cover.wordmark}</span>
        <span className="cover-tagline">{cover.tagline}</span>
      </div>
      <div className="cover-ledger" aria-hidden="true">
        {cover.ledger.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  )
}
