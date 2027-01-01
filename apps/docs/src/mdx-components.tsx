import type { MDXComponents } from "mdx/types"
import Link from "next/link"

import { Kbd } from "@/components/ui/kbd"
import { cn } from "@/lib/utils"
import { Anatomy, Pin } from "~/components/docs/anatomy"
import { ColorTable, Ramp } from "~/components/foundations/color-table"
import { EffectGrid, GlassDemo } from "~/components/foundations/elevation"
import { DimensionTable, RadiusScale, SpacingScale } from "~/components/foundations/scales"
import { TypeScale } from "~/components/foundations/type-scale"
import { Callout } from "~/components/docs/callout"
import { CodeBlock } from "~/components/docs/code-block"
import { Caution, Do, Dont, Guidelines } from "~/components/docs/guidelines"
import { InstallCommand } from "~/components/docs/install"
import { PageHeader } from "~/components/docs/page-header"
import { Screen, Surface } from "~/components/docs/screen"
import { Preview } from "~/components/docs/preview"
import { Principles } from "~/components/docs/principles"
import { PropsTable } from "~/components/docs/props-table"
import { Related } from "~/components/docs/related"
import { SpecRow, SpecTable } from "~/components/docs/spec-table"
import { Step, Steps } from "~/components/docs/steps"

function Anchor({ id }: { id?: string }) {
  if (!id) return null
  return (
    <a
      href={`#${id}`}
      aria-hidden="true"
      tabIndex={-1}
      className="ml-2 text-content-tertiary no-underline opacity-0 transition-opacity group-hover:opacity-100"
    >
      #
    </a>
  )
}

// How MDX elements render on every page, plus the doc components pages use without importing.
const components: MDXComponents = {
  h2: ({ className, children, ...props }) => (
    <h2
      className={cn(
        "group mt-16 mb-4 scroll-mt-24 border-b border-border pb-4 text-heading-sm first:mt-0",
        className
      )}
      {...props}
    >
      {children}
      <Anchor id={props.id} />
    </h2>
  ),
  h3: ({ className, children, ...props }) => (
    <h3 className={cn("group mt-10 mb-3 scroll-mt-24 text-heading-xs", className)} {...props}>
      {children}
      <Anchor id={props.id} />
    </h3>
  ),
  h4: ({ className, ...props }) => <h4 className={cn("mt-8 mb-2 text-label-md", className)} {...props} />,
  p: ({ className, ...props }) => (
    <p className={cn("my-4 text-paragraph-md text-muted-foreground [&_strong]:font-medium [&_strong]:text-foreground", className)} {...props} />
  ),
  a: ({ href = "", className, ...props }) => {
    const external = href.startsWith("http")
    const classes = cn(
      "text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground",
      className
    )
    return external ? (
      <a href={href} target="_blank" rel="noreferrer" className={classes} {...props} />
    ) : (
      <Link href={href} className={classes} {...props} />
    )
  },
  ul: ({ className, ...props }) => (
    <ul className={cn("my-4 ml-5 list-disc space-y-2 text-paragraph-md text-muted-foreground marker:text-content-tertiary", className)} {...props} />
  ),
  ol: ({ className, ...props }) => (
    <ol className={cn("my-4 ml-5 list-decimal space-y-2 text-paragraph-md text-muted-foreground marker:text-content-tertiary", className)} {...props} />
  ),
  li: ({ className, ...props }) => <li className={cn("pl-1 [&_strong]:font-medium [&_strong]:text-foreground", className)} {...props} />,
  hr: () => <hr className="my-12 border-dashed border-border" />,
  blockquote: ({ className, ...props }) => (
    <blockquote className={cn("my-6 border-l-2 border-content-brand pl-4 text-paragraph-lg text-foreground", className)} {...props} />
  ),
  code: ({ className, ...props }) => (
    <code
      className={cn(
        "rounded-md border border-border bg-background-secondary px-1.5 py-0.5 font-mono text-[0.875em] text-foreground",
        className
      )}
      {...props}
    />
  ),
  pre: ({ children }) => {
    // Fenced code: ```lang … ``` arrives as <pre><code className="language-lang">.
    const child = children as React.ReactElement<{ className?: string; children?: string }>
    const lang = child.props.className?.replace("language-", "") ?? "tsx"
    return <CodeBlock code={String(child.props.children ?? "")} lang={lang} />
  },
  table: ({ className, ...props }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-border">
      <table className={cn("w-full text-left", className)} {...props} />
    </div>
  ),
  thead: ({ className, ...props }) => <thead className={cn("bg-background-secondary", className)} {...props} />,
  tr: ({ className, ...props }) => <tr className={cn("border-b border-border last:border-b-0", className)} {...props} />,
  th: ({ className, ...props }) => <th className={cn("px-4 py-3 text-label-sm", className)} {...props} />,
  td: ({ className, ...props }) => (
    <td className={cn("px-4 py-3 align-top text-paragraph-sm text-muted-foreground [&_strong]:font-medium [&_strong]:text-foreground", className)} {...props} />
  ),
  Anatomy,
  Callout,
  ColorTable,
  DimensionTable,
  EffectGrid,
  GlassDemo,
  RadiusScale,
  Ramp,
  SpacingScale,
  TypeScale,
  Caution,
  CodeBlock,
  Do,
  Dont,
  Guidelines,
  InstallCommand,
  Kbd,
  PageHeader,
  Pin,
  Screen,
  Surface,
  Preview,
  Principles,
  PropsTable,
  Related,
  SpecRow,
  SpecTable,
  Step,
  Steps,
}

export function useMDXComponents(): MDXComponents {
  return components
}
