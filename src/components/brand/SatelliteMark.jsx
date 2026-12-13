export default function SatelliteMark({ size = 24, title, className = "" }) {
  return (
    <svg
      viewBox="0 0 1024 1024"
      width={size}
      height={size}
      className={className}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <g transform="translate(512 530) rotate(-30) scale(420)"><rect x="-0.180" y="-0.230" width="0.360" height="0.460"/><rect x="-0.930" y="-0.230" width="0.160" height="0.460"/><rect x="-0.710" y="-0.230" width="0.160" height="0.460"/><rect x="-0.490" y="-0.230" width="0.160" height="0.460"/><rect x="-0.300" y="-0.060" width="0.120" height="0.120"/><rect x="0.330" y="-0.230" width="0.160" height="0.460"/><rect x="0.550" y="-0.230" width="0.160" height="0.460"/><rect x="0.770" y="-0.230" width="0.160" height="0.460"/><rect x="0.180" y="-0.060" width="0.120" height="0.120"/><rect x="-0.05" y="-0.39" width="0.1" height="0.16"/><circle cx="0" cy="-0.45" r="0.1"/></g>
    </svg>
  );
}
