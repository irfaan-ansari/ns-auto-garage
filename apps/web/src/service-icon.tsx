import type { ReactNode } from "react";

const artwork: Record<string, ReactNode> = {
  "general-car-service-maintenance": (
    <>
      <path d="M9 30l6-15q1-3 5-3h24q4 0 5 3l6 15M6 25h6m40 0h6M10 45v7h8v-7m28 0v7h8v-7" />
      <rect x="6" y="28" width="52" height="17" rx="5" fill="white" />
      <path d="M13 35l6 1m26 0 6-1M26 39h12" />
      <path d="M25 53h14" stroke="var(--color-primary)" strokeWidth="5" />
      <path d="M20 22h24l-2-5H22z" fill="var(--color-primary)" stroke="none" />
    </>
  ),
  "engine-services": (
    <>
      <path d="M20 11h20m-10 0v7M5 26v17m0-9h7M12 23h7l4-5h19l5 9h5v-5h7v24h-7v-5h-5l-6 10H24l-6-7h-6z" />
      <path
        d="M33 23l-10 14h8l-2 10 12-16h-9z"
        fill="var(--color-primary)"
        stroke="none"
      />
    </>
  ),
  "transmission-gearbox-services": (
    <>
      <circle cx="32" cy="32" r="26" />
      <path d="M19 20v24m13-24v24m13-24v12H19" strokeWidth="4" />
      {[19, 32, 45].map((x) => (
        <circle
          key={x}
          cx={x}
          cy="20"
          r="4"
          fill="var(--color-primary)"
          stroke="none"
        />
      ))}
      <path d="M42 48V38h4a3 3 0 0 1 0 6h-4m4 0 4 4" strokeWidth="2.5" />
    </>
  ),
  "car-diagnostics-electrical-services": (
    <>
      <rect x="6" y="10" width="52" height="37" rx="5" />
      <path d="M24 47v7h16v-7m-21 7h26" />
      <path
        d="M13 30h9l5-11 8 19 5-12 3 4h8"
        stroke="var(--color-primary)"
        strokeWidth="4"
      />
    </>
  ),
  "brake-system-services": (
    <>
      <circle cx="30" cy="33" r="24" />
      <circle cx="30" cy="33" r="11" />
      <circle cx="30" cy="33" r="3" />
      <circle cx="30" cy="33" r="17" strokeDasharray="1 8" />
      <path
        d="M34 6Q56 8 59 31l-13 2Q44 21 32 18Z"
        fill="var(--color-primary)"
      />
    </>
  ),
  "suspension-steering-services": (
    <g transform="rotate(28 32 32)">
      <circle cx="32" cy="8" r="5" />
      <circle cx="32" cy="56" r="5" />
      <path d="M32 13v17m-6 1h12v16H26zM32 47v4M19 16h26M19 43h26" />
      <path
        d="M21 24l22-5m-22 13 22-5M21 40l22-5"
        stroke="var(--color-primary)"
        strokeWidth="5"
      />
    </g>
  ),
  "car-air-conditioning-ac-services": (
    <>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path
          key={angle}
          transform={`rotate(${angle} 32 32)`}
          d="M32 32V6m-7 6 7 7 7-7"
        />
      ))}
      <path d="M32 23l8 5v8l-8 5-8-5v-8z" fill="var(--color-primary)" />
    </>
  ),
  "cooling-system-services": (
    <>
      <path d="M8 16h42v29H8zM4 21h4m-4 19h4M17 16V9h12v7M15 23v15m7-15v15m7-15v15m7-15v10m7-10v3" />
      <path
        d="M49 29Q38 43 38 48a11 11 0 0 0 22 0q0-5-11-19Z"
        fill="var(--color-primary)"
      />
      <path d="M44 48q0 5 5 5" stroke="white" />
    </>
  ),
  "body-shop": (
    <>
      <path d="M12 7h23l-4 14H16z" fill="var(--color-primary)" />
      <path d="M23 21v6M7 27h30v12H24l-6 17H8l6-17H7zM37 30h6v6h-6M28 39l3 7" />
      <path d="M50 27l8-4m-8 10h9m-9 6 8 4" stroke="var(--color-primary)" />
    </>
  ),
  "paint-protection-tinting": (
    <>
      <path d="M30 6Q21 13 8 14v15q0 19 22 29 22-10 22-29v-3" />
      <path
        d="M30 16v32Q17 41 17 29v-9z"
        fill="var(--color-primary)"
        stroke="none"
      />
      <path
        d="M47 5q2 11 12 13-10 2-12 13-2-11-12-13Q45 16 47 5Z"
        fill="var(--color-primary)"
      />
    </>
  ),
  "pre-purchase-inspection": (
    <>
      <path d="M15 11H8v42h23M33 11h8v9M16 24h13m-13 8h6m-6 8h4" />
      <rect
        x="16"
        y="6"
        width="17"
        height="10"
        rx="3"
        fill="var(--color-primary)"
      />
      <circle cx="40" cy="38" r="14" />
      <path d="M50 48l9 10" strokeWidth="5" />
      <path d="M33 38l5 5 9-10" stroke="var(--color-primary)" strokeWidth="4" />
    </>
  ),
  "service-contracts": (
    <>
      <rect x="6" y="12" width="49" height="41" rx="5" />
      <path d="M6 24h49M18 6v11M43 6v11M15 33h4m7 0h4m-15 9h4m7 0h3" />
      <circle cx="47" cy="46" r="13" fill="var(--color-primary)" />
      <path d="M41 46l4 4 8-9" stroke="white" />
    </>
  ),
};

export function ServiceIcon({ slug }: { slug: string }) {
  return (
    <svg
      aria-hidden="true"
      data-service-icon={slug}
      viewBox="0 0 64 64"
      className="size-16 text-foreground motion-safe:transition-transform motion-safe:group-hover/card:-translate-y-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M11 5h49L49 59H0z"
        fill="var(--color-primary)"
        fillOpacity=".09"
        stroke="none"
      />
      {artwork[slug]}
    </svg>
  );
}
