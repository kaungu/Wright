import {
  BookOpenIcon,
  CompassIcon,
  ComponentIcon,
  DownloadIcon,
  LayersIcon,
  PaletteIcon,
  RulerIcon,
  ShapesIcon,
  SquareRoundCornerIcon,
  TypeIcon,
} from "lucide-react"

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  "/": BookOpenIcon,
  "/get-started/introduction/": BookOpenIcon,
  "/get-started/installation/": DownloadIcon,
  "/get-started/principles/": CompassIcon,
  "/foundations/colour/": PaletteIcon,
  "/foundations/elevation/": LayersIcon,
  "/foundations/iconography/": ShapesIcon,
  "/foundations/radius/": SquareRoundCornerIcon,
  "/foundations/spacing/": RulerIcon,
  "/foundations/typography/": TypeIcon,
}

/** A page's icon, the same in the sidebar and in search. Component pages share one. */
export function NavIcon({ href, className }: { href: string; className?: string }) {
  const Icon = icons[href] ?? ComponentIcon
  return <Icon className={className} />
}

export function GitHubLogo(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

/** The Figma logo in its own colours, as Logo/Figma in the Wright Site file. */
export function FigmaLogo(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="#0ACF83" d="M8 24a4 4 0 0 0 4-4v-4H8a4 4 0 0 0 0 8Z" />
      <path fill="#A259FF" d="M4 12a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4Z" />
      <path fill="#F24E1E" d="M4 4a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4Z" />
      <path fill="#FF7262" d="M12 0h4a4 4 0 0 1 0 8h-4V0Z" />
      <path fill="#1ABCFE" d="M20 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />
    </svg>
  )
}

export function ReactLogo(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2} aria-hidden="true" {...props}>
      <circle cx={12} cy={12} r={2.1} fill="currentColor" stroke="none" />
      <ellipse cx={12} cy={12} rx={11} ry={4.3} />
      <ellipse cx={12} cy={12} rx={11} ry={4.3} transform="rotate(60 12 12)" />
      <ellipse cx={12} cy={12} rx={11} ry={4.3} transform="rotate(120 12 12)" />
    </svg>
  )
}

export function TailwindLogo(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8ZM6.001 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12Z" />
    </svg>
  )
}
