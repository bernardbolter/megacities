/** Shared “finished” symbol — solid portrait frame. No text. */
export default function FinishedMark({ className = '', title = 'Finished' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 32"
      width="24"
      height="32"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : 'presentation'}
      aria-label={title || undefined}
    >
      {title ? <title>{title}</title> : null}
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="27"
        rx="1"
        fill="currentColor"
        opacity="0.85"
      />
    </svg>
  )
}
