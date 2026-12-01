// Ilustraciones planas con trazo "de rotulador" para el aire artesanal.
const trazo = { stroke: "#2b1d16", strokeWidth: 2.5, strokeLinejoin: "round", strokeLinecap: "round" };

export const Queso = ({ className = "" }) => (
  <svg viewBox="0 0 120 90" className={className} aria-hidden="true">
    <path d="M8 62 L72 14 L112 48 L112 76 L8 76 Z" fill="#e9b949" {...trazo} />
    <path d="M8 62 L112 48" fill="none" {...trazo} />
    <path d="M72 14 L112 48" fill="none" {...trazo} />
    <circle cx="36" cy="66" r="5" fill="#c8962e" {...trazo} strokeWidth="2" />
    <circle cx="66" cy="68" r="3.5" fill="#c8962e" {...trazo} strokeWidth="2" />
    <circle cx="92" cy="63" r="6" fill="#c8962e" {...trazo} strokeWidth="2" />
    <circle cx="74" cy="34" r="4" fill="#c8962e" {...trazo} strokeWidth="2" />
    <circle cx="52" cy="44" r="3" fill="#c8962e" {...trazo} strokeWidth="2" />
  </svg>
);

export const Copa = ({ className = "" }) => (
  <svg viewBox="0 0 70 120" className={className} aria-hidden="true">
    <path d="M14 8 H56 C58 34 50 52 35 54 C20 52 12 34 14 8 Z" fill="#faf4e8" {...trazo} />
    <path d="M15.5 26 H54.5 C53 42 46 51 35 52 C24 51 17 42 15.5 26 Z" fill="#6e1f2b" />
    <path d="M14 8 H56 C58 34 50 52 35 54 C20 52 12 34 14 8 Z" fill="none" {...trazo} />
    <path d="M35 54 V100" fill="none" {...trazo} />
    <path d="M18 106 C24 100 46 100 52 106 Z" fill="#faf4e8" {...trazo} />
    <path d="M44 14 C46 20 46 26 45 30" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
  </svg>
);

export const RamaOlivo = ({ className = "" }) => (
  <svg viewBox="0 0 140 70" className={className} aria-hidden="true">
    <path d="M6 58 C40 46 80 30 132 10" fill="none" {...trazo} />
    {[
      [30, 50, -30], [46, 44, 30], [62, 36, -35], [78, 30, 25], [96, 22, -30], [112, 16, 30],
    ].map(([x, y, r], i) => (
      <ellipse key={i} cx={x} cy={y + (i % 2 ? 8 : -8)} rx="11" ry="4.5" transform={`rotate(${r} ${x} ${y + (i % 2 ? 8 : -8)})`} fill="#7a8445" {...trazo} strokeWidth="2" />
    ))}
    <ellipse cx="70" cy="48" rx="6" ry="8" fill="#3d4220" {...trazo} strokeWidth="2" />
    <ellipse cx="104" cy="36" rx="5.5" ry="7.5" fill="#5b6331" {...trazo} strokeWidth="2" />
  </svg>
);

export const Taza = ({ className = "" }) => (
  <svg viewBox="0 0 100 90" className={className} aria-hidden="true">
    <path d="M30 10 C26 16 34 20 30 26 M46 6 C42 13 50 17 46 24 M62 10 C58 16 66 20 62 26" fill="none" {...trazo} strokeWidth="2" opacity=".6" />
    <path d="M14 34 H74 V52 C74 66 62 76 44 76 C26 76 14 66 14 52 Z" fill="#faf4e8" {...trazo} />
    <path d="M74 40 C90 40 90 62 72 62" fill="none" {...trazo} />
    <path d="M14 42 H74" fill="none" stroke="#6e1f2b" strokeWidth="5" />
    <path d="M6 80 H86" fill="none" {...trazo} />
  </svg>
);

// Franja de azulejo sevillano (patrón repetible)
export const FranjaAzulejo = ({ className = "", alto = 34 }) => (
  <svg className={className} width="100%" height={alto} aria-hidden="true">
    <defs>
      <pattern id="azulejo" width={alto} height={alto} patternUnits="userSpaceOnUse">
        <rect width={alto} height={alto} fill="#faf4e8" />
        <g transform={`scale(${alto / 34})`}>
          <path d="M17 3 L21 13 L31 17 L21 21 L17 31 L13 21 L3 17 L13 13 Z" fill="#3d4220" />
          <circle cx="17" cy="17" r="3.2" fill="#c8962e" />
          <path d="M0 0 L6 0 L0 6 Z M34 0 L28 0 L34 6 Z M0 34 L6 34 L0 28 Z M34 34 L28 34 L34 28 Z" fill="#5b6331" />
          <rect x="0.5" y="0.5" width="33" height="33" fill="none" stroke="#2b1d16" strokeOpacity=".25" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height={alto} fill="url(#azulejo)" />
    <line x1="0" y1="1" x2="100%" y2="1" stroke="#2b1d16" strokeWidth="2" />
    <line x1="0" y1={alto - 1} x2="100%" y2={alto - 1} stroke="#2b1d16" strokeWidth="2" />
  </svg>
);
