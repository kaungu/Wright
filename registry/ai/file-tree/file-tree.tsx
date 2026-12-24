"use client"

// File Tree from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, File tree page (FileTree 2712:3063, FileTree.Item 2712:2866, FileTree.Folder 2712:2936).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/file-tree-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   FileTree   holds the selected file: value, defaultValue and onValueChange
//   rows       36 tall, radius-md, background-hover on hover and background-tertiary when selected
//   folders    16 further in per level
import * as React from "react"
import { ChevronRightIcon, FileIcon, FolderIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

const itemClassName =
  "flex h-9 w-full min-w-0 cursor-pointer items-center gap-2 rounded-md px-3 text-left text-paragraph-sm text-foreground transition-colors duration-fast ease-fade outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-border-focus-ring data-selected:bg-muted [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"

const FileTreeContext = React.createContext<{
  value: string | undefined
  select: (value: string) => void
} | null>(null)

function FileTree({
  value,
  defaultValue,
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  /** The path of the selected file. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}) {
  const [ownValue, setOwnValue] = React.useState(defaultValue)

  return (
    <FileTreeContext.Provider
      value={{
        value: value ?? ownValue,
        select: (nextValue) => {
          setOwnValue(nextValue)
          onValueChange?.(nextValue)
        },
      }}
    >
      <div
        data-slot="file-tree"
        className={cn("flex w-full min-w-0 flex-col", className)}
        {...props}
      />
    </FileTreeContext.Provider>
  )
}

function FileTreeFolder({
  name,
  icon = <FolderIcon />,
  children,
  ...props
}: React.ComponentProps<typeof Collapsible> & {
  name: string
  icon?: React.ReactNode
}) {
  return (
    <Collapsible data-slot="file-tree-folder" {...props}>
      <CollapsibleTrigger className={cn("group/file-tree-folder", itemClassName)}>
        <ChevronRightIcon className="text-muted-foreground transition-transform duration-base ease-fade group-data-panel-open/file-tree-folder:rotate-90" />
        {icon}
        <span className="min-w-0 truncate">{name}</span>
      </CollapsibleTrigger>
      <CollapsibleContent className="flex min-w-0 flex-col pl-4">
        {children}
      </CollapsibleContent>
    </Collapsible>
  )
}

function FileTreeFile({
  value,
  name = value.split("/").at(-1),
  icon = <FileIcon />,
  className,
  onClick,
  ...props
}: Omit<React.ComponentProps<"button">, "value" | "name"> & {
  /** The file's path. The name is its last part. */
  value: string
  name?: string
  icon?: React.ReactNode
}) {
  const tree = React.useContext(FileTreeContext)
  const selected = tree?.value === value

  return (
    <button
      type="button"
      data-slot="file-tree-file"
      data-selected={selected || undefined}
      aria-current={selected || undefined}
      className={cn(itemClassName, className)}
      onClick={(event) => {
        onClick?.(event)
        tree?.select(value)
      }}
      {...props}
    >
      {icon}
      <span className="min-w-0 truncate">{name}</span>
    </button>
  )
}

export { FileTree, FileTreeFolder, FileTreeFile }
