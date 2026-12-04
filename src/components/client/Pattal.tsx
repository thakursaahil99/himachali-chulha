/**
 * A Himachali pattal: sal / tor leaves stitched into a round green plate
 * with little twig pins. Pure SVG so it scales from a 120px mini plate to
 * a 520px hero plate without blurring.
 */
const OUTER = Array.from({ length: 18 }, (_, i) => i * 20);
const INNER = Array.from({ length: 9 }, (_, i) => i * 40 + 12);
const STITCHES = Array.from({ length: 18 }, (_, i) => i * 20 + 10);

export function PattalSvg() {
  return (
    <svg viewBox="0 0 400 400" className="pattal-svg" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="pattal-base" cx="50%" cy="46%" r="55%">
          <stop offset="0%" stopColor="#8fb456" />
          <stop offset="55%" stopColor="#62902f" />
          <stop offset="100%" stopColor="#3f6620" />
        </radialGradient>
        <linearGradient id="pattal-leaf-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4c7a25" />
          <stop offset="100%" stopColor="#6d9a38" />
        </linearGradient>
        <linearGradient id="pattal-leaf-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d661c" />
          <stop offset="100%" stopColor="#5d8b2d" />
        </linearGradient>
        <radialGradient id="pattal-shine" cx="36%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="60%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pattal-dip" cx="50%" cy="50%" r="50%">
          <stop offset="70%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.22" />
        </radialGradient>
      </defs>

      {/* scalloped leaf rim */}
      {OUTER.map((deg, i) => (
        <g key={deg} transform={`rotate(${deg} 200 200)`}>
          <path d="M200 2C226 28 230 72 200 104 170 72 174 28 200 2Z" fill={`url(#pattal-leaf-${i % 2 ? "a" : "b"})`} />
          <path d="M200 8V98" stroke="#a9c977" strokeOpacity="0.55" strokeWidth="1.2" fill="none" />
          <path d="M200 40l-11-10M200 40l11-10M200 62l-13-11M200 62l13-11" stroke="#a9c977" strokeOpacity="0.3" strokeWidth="0.9" fill="none" />
        </g>
      ))}

      {/* body of the plate */}
      <circle cx="200" cy="200" r="168" fill="url(#pattal-base)" />

      {/* overlapping inner leaves give the stitched texture */}
      {INNER.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 200 200)`}>
          <path d="M200 40C250 80 252 150 200 196 148 150 150 80 200 40Z" fill="#ffffff" fillOpacity="0.05" stroke="#2f5216" strokeOpacity="0.22" strokeWidth="1" />
          <path d="M200 48V190" stroke="#c4dc95" strokeOpacity="0.28" strokeWidth="1" fill="none" />
        </g>
      ))}

      {/* twig stitches (seenk) */}
      {STITCHES.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 200 200)`}>
          <path d="M191 38 209 30" stroke="#8a6a3a" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M191 38 209 30" stroke="#c9a46a" strokeWidth="0.9" strokeLinecap="round" />
        </g>
      ))}

      <circle cx="200" cy="200" r="168" fill="url(#pattal-dip)" />
      <circle cx="200" cy="200" r="122" fill="none" stroke="#2f5216" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="3 6" />
      <circle cx="200" cy="200" r="168" fill="url(#pattal-shine)" />
    </svg>
  );
}
