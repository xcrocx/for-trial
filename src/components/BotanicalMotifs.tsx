import { SVGProps } from 'react';

export function DaisyFlower({
  petals = '#FFF8F2',
  center = '#F3C969',
  className = 'h-8 w-8',
  ...props
}: SVGProps<SVGSVGElement> & { petals?: string; center?: string }) {
  const angles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {angles.map((deg) => (
        <ellipse
          key={deg}
          cx="32"
          cy="14"
          rx="4.6"
          ry="11.5"
          fill={petals}
          stroke="#D88A96"
          strokeOpacity="0.35"
          strokeWidth="0.8"
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="8.5" fill={center} />
      <circle cx="32" cy="32" r="5.5" fill="#E3AD42" fillOpacity="0.55" />
    </svg>
  );
}

export function RoseBlossom({
  outer = '#72172E',
  mid = '#9B2240',
  inner = '#C95A72',
  className = 'h-9 w-9',
  ...props
}: SVGProps<SVGSVGElement> & {
  outer?: string;
  mid?: string;
  inner?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Leaves */}
      <path
        d="M15 44C10 38 11 30 18 28C22 33 21 41 15 44Z"
        fill="#3F5E3F"
        fillOpacity="0.72"
      />
      <path
        d="M49 44C54 38 53 30 46 28C42 33 43 41 49 44Z"
        fill="#3F5E3F"
        fillOpacity="0.72"
      />
      {/* Outer wine petals */}
      <circle cx="32" cy="31" r="17" fill={outer} />
      <ellipse cx="22" cy="27" rx="10" ry="12" fill={outer} />
      <ellipse cx="42" cy="27" rx="10" ry="12" fill={outer} />
      {/* Mid petals */}
      <circle cx="32" cy="30" r="12.5" fill={mid} />
      <path
        d="M23 25C26 18 38 18 41 25C39 33 25 33 23 25Z"
        fill={inner}
        fillOpacity="0.7"
      />
      {/* Swirl */}
      <path
        d="M32 23C36 23 39 26 38 30C37 34 32 36 28 34C25 32 25 27 29 26C32 25 34 27 33 30"
        stroke="#FFF7F2"
        strokeOpacity="0.65"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FloralDivider({ dark = false }: { dark?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="my-4 flex items-center justify-center gap-3"
    >
      <span
        className={`h-px w-12 ${
          dark ? 'bg-[#F2D5D8]/30' : 'bg-[#72172E]/25'
        }`}
      />
      <DaisyFlower
        className="h-6 w-6"
        petals={dark ? '#FFF7F2' : '#FFFFFF'}
      />
      <RoseBlossom className="h-7 w-7" />
      <DaisyFlower
        className="h-6 w-6"
        petals={dark ? '#F2D5D8' : '#F2D5D8'}
      />
      <span
        className={`h-px w-12 ${
          dark ? 'bg-[#F2D5D8]/30' : 'bg-[#72172E]/25'
        }`}
      />
    </div>
  );
}
