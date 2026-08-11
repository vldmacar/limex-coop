// A flagpole drawn the way the product actually works: a tapered pole with a
// ball on top, and cloth split into vertical slices that each lag a beat
// behind the one before it. The slice tied to the pole barely moves; the fly
// end travels most.

export default function FlagMark({ className = "", slices = 18 }) {
  const hoist = 74; // where the cloth meets the pole
  const fly = 392; // free edge
  const top = 34;
  const height = 132;
  const width = (fly - hoist) / slices;
  const band = height / 3;

  const parts = [];
  for (let i = 0; i < slices; i += 1) {
    const t = i / (slices - 1);
    parts.push({
      x: hoist + i * width,
      amp: 1 + t * t * 9, // still at the hoist, lively at the fly end
      delay: -(t * 1.9),
      // Folds are drawn as a shadow laid over the cloth, not as transparency:
      // the white band would keep no fold at all against a light background.
      shade: 0.09 - Math.sin(t * Math.PI * 2.2) * 0.09,
    });
  }

  return (
    <svg
      viewBox="0 0 420 470"
      className={className}
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      {/* ball finial */}
      <circle cx="60" cy="22" r="9" fill="rgb(var(--accent))" />

      {/* the pole: 12 m of polyester, wider at the base than at the top */}
      <path
        d="M55.5 30 L64.5 30 L68 430 L52 430 Z"
        fill="rgb(var(--surface))"
        stroke="rgb(var(--ink) / 0.35)"
        strokeWidth="1.5"
      />

      {/* anchor plate and ground line */}
      <rect x="34" y="430" width="52" height="7" fill="rgb(var(--ink) / 0.55)" />
      <line
        x1="8"
        y1="437.5"
        x2="412"
        y2="437.5"
        stroke="rgb(var(--ink) / 0.18)"
        strokeWidth="1.5"
      />

      {/* halyard */}
      <line
        x1="64"
        y1="34"
        x2="70"
        y2="424"
        stroke="rgb(var(--ink) / 0.25)"
        strokeWidth="1"
      />

      {/* the cloth */}
      <g>
        {parts.map((p, i) => (
          <g
            key={i}
            className="flag-slice"
            style={{
              "--amp": p.amp,
              animationDelay: `${p.delay}s`,
            }}
          >
            {/* the Serbian tricolour: red, blue, white, in equal bands */}
            <rect
              x={p.x}
              y={top}
              width={width + 0.8}
              height={band}
              fill="rgb(var(--flag-red))"
            />
            <rect
              x={p.x}
              y={top + band}
              width={width + 0.8}
              height={band}
              fill="rgb(var(--flag-blue))"
            />
            <rect
              x={p.x}
              y={top + band * 2}
              width={width + 0.8}
              height={band}
              fill="rgb(var(--flag-white))"
            />

            {/* fold shadow across all three bands */}
            <rect
              x={p.x}
              y={top}
              width={width + 0.8}
              height={height}
              fill="rgb(var(--ink))"
              opacity={p.shade}
            />

            {/* hairline, so the white band keeps an edge on a light page */}
            <rect
              x={p.x}
              y={top + height - 1}
              width={width + 0.8}
              height={1}
              fill="rgb(var(--ink) / 0.25)"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
