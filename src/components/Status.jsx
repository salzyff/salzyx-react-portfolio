export default function Status({ status }) {
  return (
    <span className={`status status--${status.tone}`}>
      <i aria-hidden="true" />
      {status.label}
    </span>
  )
}
