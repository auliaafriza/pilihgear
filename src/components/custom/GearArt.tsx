import type { ReactElement } from "react"
import type { ArtKind } from "@/lib/types"
import { cn } from "@/lib/utils"

const DARK = "#17211a"

const dots = (cx: number, cy: number) =>
  [-16, 0, 16].flatMap((x) =>
    [-18, -2, 14].map((y) => <circle key={`${x}${y}`} cx={cx + x} cy={cy + y} r="3.2" fill={DARK} />),
  )

const strings = (cx: number, cy: number, rx: number, ry: number) => (
  <g stroke="#9ca3af" strokeWidth="1">
    {[-0.6, -0.3, 0, 0.3, 0.6].map((k) => (
      <g key={k}>
        <line x1={cx + rx * k} y1={cy - ry * 0.75} x2={cx + rx * k} y2={cy + ry * 0.75} />
        <line x1={cx - rx * 0.75} y1={cy + ry * k} x2={cx + rx * 0.75} y2={cy + ry * k} />
      </g>
    ))}
  </g>
)

const SHAPES: Record<ArtKind, (color: string) => ReactElement> = {
  padel: (color) => (
    <g transform="rotate(35 60 60)">
      <rect x="53" y="80" width="14" height="34" rx="6" fill={DARK} />
      <path d="M60 6c24 0 36 16 34 38-2 20-16 30-26 40H52C42 74 28 64 26 44 24 22 36 6 60 6Z" fill={color} />
      <path
        d="M60 14c18 0 28 12 26 30-2 16-14 25-22 32h-8c-8-7-20-16-22-32-2-18 8-30 26-30Z"
        fill={DARK}
        opacity=".25"
      />
      {dots(60, 40)}
    </g>
  ),
  paddle: (color) => (
    <g transform="rotate(35 60 60)">
      <rect x="53" y="78" width="14" height="36" rx="6" fill={DARK} />
      <rect x="31" y="8" width="58" height="76" rx="20" fill={color} stroke={DARK} strokeWidth="4" />
    </g>
  ),
  tennis: (color) => (
    <g transform="rotate(35 60 60)">
      <rect x="55" y="78" width="10" height="38" rx="4" fill={DARK} />
      {strings(60, 42, 30, 36)}
      <ellipse cx="60" cy="42" rx="30" ry="36" fill="none" stroke={color} strokeWidth="7" />
    </g>
  ),
  badminton: (color) => (
    <g transform="rotate(35 60 60)">
      <rect x="58.5" y="66" width="3" height="28" fill={DARK} />
      <rect x="55" y="90" width="10" height="28" rx="4" fill={color} />
      {strings(60, 36, 24, 30)}
      <ellipse cx="60" cy="36" rx="24" ry="30" fill="none" stroke={color} strokeWidth="4" />
    </g>
  ),
  mat: (color) => (
    <g>
      <rect x="14" y="44" width="78" height="42" rx="6" fill={color} />
      <circle cx="92" cy="65" r="21" fill={color} stroke={DARK} strokeWidth="3" />
      <circle cx="92" cy="65" r="9" fill="none" stroke={DARK} strokeWidth="3" />
    </g>
  ),
  shoe: (color) => (
    <g>
      <path d="M14 74V46l18-4 16 18 36 10c14 4 24 8 24 18H18c-3 0-4-6-4-14Z" fill={color} />
      <path d="M16 86h92c0 8-4 11-10 11H24c-5 0-8-4-8-11Z" fill={DARK} />
      <path d="m48 62-8 8m18-5-8 8m18-5-8 8" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  ball: (color) => (
    <g>
      <circle cx="60" cy="62" r="36" fill={color} />
      <path d="M32 40c20 8 24 34 12 50M88 40c-20 8-24 34-12 50" fill="none" stroke="#fff" strokeWidth="4" />
    </g>
  ),
  protector: (color) => (
    <g>
      <path d="M36 16h48l-6 44 6 44H36l6-44Z" fill={color} />
      <ellipse cx="60" cy="60" rx="14" ry="20" fill="none" stroke={DARK} strokeWidth="5" />
    </g>
  ),
  bottle: (color) => (
    <g>
      <rect x="50" y="10" width="20" height="14" rx="3" fill={DARK} />
      <path d="M46 24h28l8 16v62c0 5-4 8-8 8H46c-4 0-8-3-8-8V40Z" fill={color} />
      <rect x="38" y="58" width="44" height="22" fill="#fff" opacity=".3" />
    </g>
  ),
  towel: (color) => (
    <g>
      <rect x="30" y="18" width="60" height="86" rx="8" fill={color} />
      <path d="M30 82h60M30 92h60" stroke="#fff" strokeWidth="4" />
    </g>
  ),
  shirt: (color) => (
    <g>
      <path d="M42 18 18 34l12 22 8-5v52h44V51l8 5 12-22-24-16c-4 14-32 14-36 0Z" fill={color} />
    </g>
  ),
  bag: (color) => (
    <g>
      <path d="M42 44c0-28 36-28 36 0" fill="none" stroke={DARK} strokeWidth="6" />
      <rect x="18" y="42" width="84" height="56" rx="18" fill={color} />
      <rect x="32" y="66" width="56" height="20" rx="8" fill="#fff" opacity=".22" />
    </g>
  ),
  grip: (color) => (
    <g>
      <circle cx="60" cy="60" r="36" fill="none" stroke={color} strokeWidth="18" />
      <path d="M32 40 50 26m-22 34 40-36M40 88l52-46" stroke={DARK} strokeWidth="2" opacity=".35" />
    </g>
  ),
}

interface GearArtProps {
  kind: ArtKind
  color: string
  label?: string
  className?: string
}

/** Original generic illustration, used instead of product photos. */
export function GearArt({ kind, color, label, className }: Readonly<GearArtProps>) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={cn("h-full w-full", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {SHAPES[kind](color)}
    </svg>
  )
}
