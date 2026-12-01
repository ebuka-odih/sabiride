/*
 * Flat brand-colour illustrations for the Products page.
 * Objects only (cars, chargers, phones), drawn in the site palette.
 */

const SKY = '#DCEFFA';
const B1 = '#BFDDF0';
const B2 = '#A3CDE8';
const ROAD = '#033C59';
const TYRE = '#0B1720';

/** Side-view car facing right, ~120×50 units, drawn at (x, y). */
function SideCar({ x = 0, y = 0, s = 1, color = '#0088CD', badge = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M5 35 Q5 26 14 24 L32 22 L46 10 Q50 7 56 7 L84 7 Q90 7 94 11 L106 22 L114 24 Q120 26 120 33 V38 Q120 41 117 41 H8 Q5 41 5 38 Z" fill={color} />
      <path d="M50 11 H71 V22 H40 Z" fill="#E0F2FE" />
      <path d="M75 11 H87 Q90 11 92 14 L99 22 H75 Z" fill="#E0F2FE" />
      <rect x="113" y="27" width="6" height="4" rx="1.5" fill="#FDE68A" />
      <rect x="5" y="28" width="4" height="4" rx="1.5" fill="#F87171" />
      <circle cx="30" cy="41" r="9.5" fill={TYRE} /><circle cx="30" cy="41" r="4" fill="#CBD5E1" />
      <circle cx="95" cy="41" r="9.5" fill={TYRE} /><circle cx="95" cy="41" r="4" fill="#CBD5E1" />
      {badge && <g><circle cx="62" cy="31" r="6" fill="#fff" /><path d="M63 26.5 59.5 31.5h3l-1 4 3.5-5h-3z" fill={color} /></g>}
    </g>
  );
}

function City({ dark = false }) {
  const a = dark ? '#0B4E73' : B1;
  const b = dark ? '#0A5F8C' : B2;
  return (
    <g>
      <rect x="20" y="70" width="46" height="130" rx="4" fill={a} />
      <rect x="74" y="40" width="40" height="160" rx="4" fill={b} />
      <rect x="122" y="90" width="52" height="110" rx="4" fill={a} />
      <rect x="250" y="60" width="44" height="140" rx="4" fill={b} />
      <rect x="302" y="96" width="60" height="104" rx="4" fill={a} />
      <g fill={dark ? '#67E8F9' : '#fff'} opacity={dark ? 0.5 : 0.7}>
        {[0, 1, 2, 3, 4, 5].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={82 + c * 14} y={52 + r * 22} width="8" height="10" rx="1.5" />))}
        {[0, 1, 2, 3, 4].map((r) => [0, 1].map((c) => <rect key={`b${r}${c}`} x={258 + c * 16} y={74 + r * 22} width="8" height="10" rx="1.5" />))}
      </g>
    </g>
  );
}

function Road({ y = 228 }) {
  return (
    <g>
      <rect x="0" y={y} width="400" height={300 - y} fill={ROAD} />
      <path d={`M0 ${y + 26} H400`} stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeDasharray="18 16" />
    </g>
  );
}

export function RideIllustration() {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label="Illustration of a Sabi car on a city road">
      <rect width="400" height="300" fill={SKY} />
      <circle cx="330" cy="60" r="26" fill="#FDE68A" />
      <City />
      <Road />
      <SideCar x={130} y={180} s={1.25} badge />
      <g transform="translate(206 120)">
        <path d="M0 -26a16 16 0 0 1 16 16c0 12-16 26-16 26S-16 2-16 -10a16 16 0 0 1 16-16z" fill="#033C59" />
        <circle cx="0" cy="-10" r="6" fill="#67E8F9" />
      </g>
    </svg>
  );
}

export function EvFleetIllustration() {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label="Illustration of a fleet of electric cars">
      <rect width="400" height="300" fill={SKY} />
      <g fill="#22C55E" opacity=".25"><circle cx="60" cy="150" r="40" /><circle cx="350" cy="140" r="46" /></g>
      <City />
      <rect x="0" y="210" width="400" height="90" fill="#E2EAF0" />
      <g stroke="#fff" strokeWidth="3"><path d="M10 222 V290 M140 222 V290 M270 222 V290 M392 222 V290" /></g>
      <SideCar x={14} y={226} s={0.98} color="#033C59" badge />
      <SideCar x={144} y={226} s={0.98} badge />
      <SideCar x={274} y={226} s={0.98} color="#033C59" badge />
      <g transform="translate(200 70)">
        <circle r="30" fill="#fff" />
        <path d="M3-18-12 4h11l-3 15L11-4H0z" fill="#0088CD" />
      </g>
    </svg>
  );
}

export function ChargingIllustration() {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label="Illustration of an electric car at a charging station">
      <rect width="400" height="300" fill={SKY} />
      <rect x="40" y="40" width="320" height="16" rx="8" fill="#033C59" />
      <rect x="70" y="56" width="8" height="160" fill="#033C59" /><rect x="322" y="56" width="8" height="160" fill="#033C59" />
      <rect x="0" y="216" width="400" height="84" fill="#E2EAF0" />
      <g>
        <rect x="96" y="104" width="54" height="112" rx="10" fill="#fff" stroke="#033C59" strokeWidth="4" />
        <rect x="106" y="116" width="34" height="26" rx="4" fill="#033C59" />
        <rect x="111" y="128" width="20" height="8" rx="2" fill="#22C55E" />
        <path d="M126 152 117 165h7l-2 10 9-13h-7z" fill="#0088CD" />
        <path d="M150 180 C175 180 180 222 210 222" fill="none" stroke="#033C59" strokeWidth="5" strokeLinecap="round" />
      </g>
      <SideCar x={196} y={176} s={1.2} badge />
      <g fill="none" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" opacity=".8">
        <path d="M330 120 a18 18 0 0 1 0 30" /><path d="M342 110 a32 32 0 0 1 0 50" />
      </g>
    </svg>
  );
}

export function MaintenanceIllustration() {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label="Illustration of an electric car being serviced">
      <rect width="400" height="300" fill={SKY} />
      <rect x="0" y="226" width="400" height="74" fill="#E2EAF0" />
      <rect x="70" y="214" width="250" height="12" rx="4" fill="#033C59" />
      <g transform="translate(80 150) scale(1.7)">
        <path d="M5 35 Q5 26 14 24 L32 22 L46 10 Q50 7 56 7 L84 7 Q90 7 94 11 L106 22 L114 24 Q120 26 120 33 V38 Q120 41 117 41 H8 Q5 41 5 38 Z" fill="#0088CD" />
        <path d="M50 11 H71 V22 H40 Z" fill="#E0F2FE" />
        <path d="M75 11 H87 Q90 11 92 14 L99 22 H75 Z" fill="#E0F2FE" />
        <path d="M100 22 L122 2 L126 6 L110 24 Z" fill="#0369A1" />
        <circle cx="30" cy="41" r="9.5" fill={TYRE} /><circle cx="30" cy="41" r="4" fill="#CBD5E1" />
        <circle cx="95" cy="41" r="9.5" fill={TYRE} /><circle cx="95" cy="41" r="4" fill="#CBD5E1" />
      </g>
      <g transform="translate(286 46)">
        <rect width="96" height="74" rx="12" fill="#fff" stroke="#033C59" strokeWidth="3" />
        <rect x="14" y="16" width="56" height="26" rx="5" fill="none" stroke="#033C59" strokeWidth="3" />
        <rect x="70" y="24" width="6" height="10" rx="2" fill="#033C59" />
        <rect x="18" y="20" width="36" height="18" rx="2" fill="#22C55E" />
        <rect x="14" y="52" width="68" height="8" rx="4" fill="#E2EAF0" /><rect x="14" y="52" width="50" height="8" rx="4" fill="#0088CD" />
      </g>
      <g transform="translate(40 60) rotate(-35)">
        <rect x="-6" y="0" width="12" height="70" rx="5" fill="#033C59" />
        <path d="M-16 -4 a16 16 0 1 1 32 0 l-8 8 h-16 z" fill="#033C59" />
        <circle cx="0" cy="-8" r="6" fill={SKY} />
      </g>
      <rect x="300" y="240" width="70" height="40" rx="6" fill="#F59E0B" /><rect x="296" y="232" width="78" height="12" rx="4" fill="#B45309" />
    </svg>
  );
}

export function CashIllustration() {
  return (
    <svg viewBox="0 0 400 260" role="img" aria-label="Illustration of the Sabi Cash mobility wallet">
      <rect width="400" height="260" fill="#022C42" />
      <City dark />
      <g stroke="#67E8F9" strokeWidth="2" fill="none" opacity=".7">
        <path d="M60 60 L150 40 L250 70 L340 44" strokeDasharray="5 6" />
      </g>
      {[[60, 60], [150, 40], [250, 70], [340, 44]].map(([cx, cy]) => (
        <g key={cx}><rect x={cx - 13} y={cy - 13} width="26" height="26" rx="6" fill="#0088CD" /><rect x={cx - 6} y={cy - 6} width="12" height="12" rx="2" fill="#fff" opacity=".85" /></g>
      ))}
      <g transform="translate(150 86)">
        <rect width="100" height="168" rx="16" fill="#fff" />
        <rect x="8" y="10" width="84" height="148" rx="10" fill="#F1F6FA" />
        <rect x="16" y="20" width="68" height="40" rx="8" fill="#0088CD" />
        <text x="24" y="36" fontFamily="Lato, sans-serif" fontSize="8" fontWeight="700" fill="#E0F2FE">Sabi Cash</text>
        <text x="24" y="52" fontFamily="Bricolage Grotesque, Lato, sans-serif" fontSize="15" fontWeight="800" fill="#fff">₦24,100</text>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(16 ${72 + i * 24})`}>
            <circle cx="8" cy="8" r="7" fill={i === 2 ? '#22C55E' : '#033C59'} />
            <rect x="20" y="3" width="36" height="5" rx="2.5" fill="#94A3B8" /><rect x="20" y="11" width="24" height="4" rx="2" fill="#CBD5E1" />
          </g>
        ))}
      </g>
      <SideCar x={262} y={200} s={0.95} badge />
      <g transform="translate(96 196)">
        <circle r="24" fill="#FBBF24" /><circle r="17" fill="none" stroke="#B45309" strokeWidth="2" />
        <text x="0" y="6" textAnchor="middle" fontFamily="Lato, sans-serif" fontSize="17" fontWeight="900" fill="#92400E">₦</text>
      </g>
    </svg>
  );
}
