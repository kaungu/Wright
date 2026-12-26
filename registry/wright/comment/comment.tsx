"use client"

// Wright Comment: a discussion thread for a page or market. Wright-only (no shadcn counterpart), built from Wright
// items: Avatar, Fancy button, Dropdown menu and Input Group.
// Figma: Wright UI Kit — Alpha, Comments page (Comment 349:58, Comment input 349:124, Comment menu 349:62,
// Comment list 349:224).
//   Comment       avatar (Avatar xs, 28) 12 from the body; the body stacks header and text 4 apart, then the
//                 actions 8 below the text (plus Figma's 2 of top padding). Header: author 3. Label/Small in content-primary, an optional badge (Figma's
//                 Show position, a Badge subtle X Small) and the time in 4. Paragraph/X Small content-secondary, 8
//                 apart, with the more menu (ghost icon-xs Fancy button, 12px ellipsis) at the end. Text 4. Paragraph/Small.
//   Actions       Like and Reply, 16 apart, each a 16px icon 8 from its label in content-secondary. The like count
//                 is 3. Label/Small and Reply is 3. Label/X Small, as in Figma. Liked=true fills the heart and turns
//                 the count content-negative.
//   Comment menu  Dropdown menu, aligned to the end: Share and Report by default.
//   Comment input Input Group 48 tall, radius-xl, 4. Paragraph/Medium text, 16 in from the left; an optional
//                 ghost icon Fancy button (Figma's sticker) and a brand Post button, disabled until there is text.
//   Comment list  a toolbar row (12 apart) over the comments, 8 between them; comments are 16 apart.
import * as React from "react"
import { EllipsisIcon, FlagIcon, HeartIcon, MessageCircleIcon, ShareIcon, StickerIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { FancyButton } from "@/components/ui/fancy-button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

function CommentList({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="comment-list" className={cn("flex flex-col gap-2", className)} {...props} />
}

function CommentListToolbar({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="comment-list-toolbar" className={cn("flex items-center gap-3", className)} {...props} />
}

function CommentListItems({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="comment-list-items" role="list" className={cn("flex flex-col gap-4", className)} {...props} />
}

function Comment({ className, ...props }: React.ComponentProps<"article">) {
  return <article data-slot="comment" role="listitem" className={cn("flex items-start gap-3", className)} {...props} />
}

function CommentAvatar({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="comment-avatar" className={cn("flex shrink-0", className)} {...props} />
}

function CommentBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="comment-body" className={cn("flex min-w-0 flex-1 flex-col gap-1", className)} {...props} />
}

function CommentHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="comment-header"
      className={cn("flex min-h-7 items-center justify-between gap-2", className)}
      {...props}
    />
  )
}

function CommentMeta({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="comment-meta" className={cn("flex min-w-0 items-center gap-2", className)} {...props} />
}

function CommentAuthor({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="comment-author" className={cn("truncate text-label-sm text-foreground", className)} {...props} />
}

function CommentTime({ className, ...props }: React.ComponentProps<"time">) {
  return (
    <time
      data-slot="comment-time"
      className={cn("shrink-0 text-paragraph-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function CommentContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="comment-content"
      className={cn("flex flex-col gap-2 text-paragraph-sm text-foreground [&>p]:break-words", className)}
      {...props}
    />
  )
}

function CommentActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="comment-actions" className={cn("mt-1 flex items-center gap-4 pt-0.5", className)} {...props} />
}

const actionClass =
  "inline-flex items-center gap-2 rounded-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-border-focus-ring [&_svg]:size-4 [&_svg]:shrink-0"

function CommentLike({
  className,
  liked = false,
  count,
  ...props
}: React.ComponentProps<"button"> & { liked?: boolean; count?: number }) {
  return (
    <button
      type="button"
      data-slot="comment-like"
      data-liked={liked || undefined}
      aria-pressed={liked}
      aria-label={liked ? "Unlike" : "Like"}
      className={cn(actionClass, "data-liked:text-destructive data-liked:[&_svg]:fill-current", className)}
      {...props}
    >
      <HeartIcon />
      {count !== undefined && <span className="text-label-sm tabular-nums">{count}</span>}
    </button>
  )
}

function CommentReply({ className, children = "Reply", ...props }: React.ComponentProps<"button">) {
  return (
    <button type="button" data-slot="comment-reply" className={cn(actionClass, className)} {...props}>
      <MessageCircleIcon />
      <span className="text-label-xs">{children}</span>
    </button>
  )
}

/** The comment's more menu. Pass DropdownMenuItems as children, or leave empty for Share and Report. */
function CommentMenu({
  children,
  onShare,
  onReport,
  label = "More",
}: {
  children?: React.ReactNode
  onShare?: () => void
  onReport?: () => void
  label?: string
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<FancyButton data-slot="comment-menu-trigger" variant="ghost" size="icon-xs" aria-label={label} />}
      >
        <EllipsisIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent data-slot="comment-menu" align="end" className="w-40">
        {children ?? (
          <>
            <DropdownMenuItem onClick={onShare}>
              <ShareIcon />
              Share
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onReport}>
              <FlagIcon />
              Report
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function CommentInput({
  className,
  value,
  defaultValue = "",
  onValueChange,
  onPost,
  placeholder = "Add a comment…",
  postLabel = "Post",
  sticker = true,
  onSticker,
  ...props
}: Omit<React.ComponentProps<"form">, "onSubmit" | "defaultValue"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onPost?: (value: string) => void
  placeholder?: string
  postLabel?: React.ReactNode
  /** Figma's Show sticker: a ghost icon button before Post. */
  sticker?: boolean
  onSticker?: () => void
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const text = value ?? inner
  const setText = (next: string) => {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }
  return (
    <form
      data-slot="comment-input"
      className={cn("w-full", className)}
      onSubmit={(event) => {
        event.preventDefault()
        if (!text.trim()) return
        onPost?.(text)
        setText("")
      }}
      {...props}
    >
      <InputGroup className="h-12 rounded-xl">
        <InputGroupInput
          aria-label={placeholder}
          placeholder={placeholder}
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="h-full pl-4 text-paragraph-md"
        />
        <InputGroupAddon align="inline-end" className="pl-0.5 pr-1.5">
          {sticker && (
            <FancyButton type="button" variant="ghost" size="icon-sm" aria-label="Add a sticker" onClick={onSticker}>
              <StickerIcon />
            </FancyButton>
          )}
          <FancyButton type="submit" variant="brand" size="sm" disabled={!text.trim()}>
            {postLabel}
          </FancyButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  )
}

export {
  Comment,
  CommentActions,
  CommentAuthor,
  CommentAvatar,
  CommentBody,
  CommentContent,
  CommentHeader,
  CommentInput,
  CommentLike,
  CommentList,
  CommentListItems,
  CommentListToolbar,
  CommentMenu,
  CommentMeta,
  CommentReply,
  CommentTime,
}
