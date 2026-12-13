/** Shared “in production” symbol — dashed portrait frame. No text. */
export default function InProductionMark({ className = '', title = 'In production' }) {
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
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="3 2.5"
      />
    </svg>
  )
}
