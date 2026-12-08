"use client"

// Wright Avatar: shadcn's Avatar (Base UI, vega style) with the Figma kit's sizes and colours.
// Figma: Wright UI Kit — Alpha, Avatars page (Avatar set 102:41, Avatar group 102:87).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/avatar.tsx, with
//   the cn-avatar-* classes from apps/v4/registry/styles/style-vega.css written in.
// Parts, props and data-slot names are upstream's. Wright changes:
//   Size    xs 28 · sm 36 · md 48 · lg 56 (Figma) → size="xs" | "sm" | "md" | "lg".
//           size="default" is sm, so shadcn examples keep working. (shadcn's own scale is sm 24 ·
//           default 32 · lg 40; Wright's sm and lg are bigger.)
//   Text    initials: xs Label/X Small, sm Paragraph/Small, md Paragraph/Medium, lg Paragraph/Large.
//   Icon    xs 14 · sm 16 · md 20 · lg 24, content-secondary.
//   Colours Fallback background-tertiary + content-secondary (bg-muted, text-muted-foreground).
//           No hairline border on the avatar (Figma has none; upstream adds one with after:).
//   Badge   the status dot: 8 · 10 · 12 · 14, Intent solid colour (set data-intent="success" for
//           online), 2px background-primary ring, bottom-right corner.
//   Group   avatars overlap by 8px with a 2px background-primary ring; the count chip matches the
//           avatars' size and text style.
// Figma's Type=mesh (the generated placeholder paint) is artwork, not part of this item: pass an
// image instead.
import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

import { cn } from "@/lib/utils"

function Avatar({
  className,
  size = "sm",
  ...props
}: AvatarPrimitive.Root.Props & {
  size?: "xs" | "sm" | "md" | "lg" | "default"
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size === "default" ? "sm" : size}
      className={cn(
        "group/avatar relative flex size-9 shrink-0 rounded-full select-none data-[size=lg]:size-14 data-[size=md]:size-12 data-[size=xs]:size-7",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full rounded-full object-cover", className)}
      {...props}
    />
  )
}

function AvatarFallback({ className, ...props }: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted text-paragraph-sm text-muted-foreground group-data-[size=lg]/avatar:text-paragraph-lg group-data-[size=md]/avatar:text-paragraph-md group-data-[size=xs]/avatar:text-label-xs [&>svg]:size-4 group-data-[size=lg]/avatar:[&>svg]:size-6 group-data-[size=md]/avatar:[&>svg]:size-5 group-data-[size=xs]/avatar:[&>svg]:size-3.5",
        className
      )}
      {...props}
    />
  )
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute right-0 bottom-0 z-10 inline-flex size-2.5 items-center justify-center rounded-full bg-intent-solid text-intent-solid-foreground ring-2 ring-background select-none group-data-[size=lg]/avatar:size-3.5 group-data-[size=md]/avatar:size-3 group-data-[size=xs]/avatar:size-2 [&>svg]:hidden",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroupCount({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-paragraph-sm text-muted-foreground ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-14 group-has-data-[size=lg]/avatar-group:text-paragraph-lg group-has-data-[size=md]/avatar-group:size-12 group-has-data-[size=md]/avatar-group:text-paragraph-md group-has-data-[size=xs]/avatar-group:size-7 group-has-data-[size=xs]/avatar-group:text-label-xs [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-6 group-has-data-[size=md]/avatar-group:[&>svg]:size-5 group-has-data-[size=xs]/avatar-group:[&>svg]:size-3.5",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarBadge }
