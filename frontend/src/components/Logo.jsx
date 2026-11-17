// Custom SVG logotype — the Q has an extended descending tail that sweeps
// through the baseline, echoing a calligraphic masthead treatment.
// Works in any single fill color; defaults to white for dark backgrounds.
export default function Logo({
  color = "currentColor",
  height = 28,
  className = "",
}) {
  const ratio = 3.4
  const width = height * ratio

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 136 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Quorvix"
    >
      {/* ── Custom Q letterform ─────────────────────────────────────────── */}
      {/* Outer circle */}
      <ellipse
        cx="18"
        cy="18"
        rx="14"
        ry="14"
        stroke={color}
        strokeWidth="2.6"
        fill="none"
      />
      {/* Extended tail — sweeps out from lower-right, drops below baseline */}
      <path
        d="M26 24 L34 36"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Inner pupil dot — publishing house mark */}
      <circle cx="18" cy="18" r="3" fill={color} />

      {/* ── uorvix lettering ─────────────────────────────────────────────── */}
      {/* u */}
      <path
        d="M42 10 L42 24 Q42 30 48 30 Q54 30 54 24 L54 10"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* o */}
      <ellipse
        cx="65"
        cy="22"
        rx="7"
        ry="8"
        stroke={color}
        strokeWidth="2.2"
        fill="none"
      />
      {/* r */}
      <path
        d="M78 14 L78 30 M78 18 Q78 14 86 14"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* v */}
      <path
        d="M91 14 L97 30 L103 14"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* i */}
      <line
        x1="109"
        y1="14"
        x2="109"
        y2="30"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="109" cy="9" r="1.8" fill={color} />
      {/* x */}
      <path
        d="M118 14 L130 30 M130 14 L118 30"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* ── Thin baseline rule — masthead underline ───────────────────────── */}
      <line
        x1="42"
        y1="35"
        x2="130"
        y2="35"
        stroke={color}
        strokeWidth="0.8"
        opacity="0.4"
      />
    </svg>
  )
}
