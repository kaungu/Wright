import type { Meta, StoryObj } from "@storybook/react-vite"
import { ChevronDownIcon } from "lucide-react"
import { useState } from "react"

import { Avatar, AvatarFallback } from "../../../registry/wright/avatar/avatar"
import { Badge } from "../../../registry/wright/badge/badge"
import { FancyButton } from "../../../registry/wright/fancy-button/fancy-button"
import { Checkbox } from "../../../registry/base/checkbox/checkbox"
import { Label } from "../../../registry/base/label/label"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "../../../registry/wright/dropdown-menu/dropdown-menu"
import {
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
} from "../../../registry/wright/comment/comment"
import { Grid, figmaUrl } from "./grid"

type Item = { id: number; name: string; initials: string; time: string; text: string; likes: number; liked?: boolean; badge?: string }

const items: Item[] = [
  { id: 1, name: "quietmoon", initials: "QM", time: "5h ago", text: "The price here doesn’t match the exchange charts I’m watching. Which feed settles this?", likes: 0 },
  { id: 2, name: "harbourlight", initials: "HL", time: "4h ago", text: "Same question. The docs link to the settlement source.", likes: 3, badge: "Author" },
  { id: 3, name: "northwind", initials: "NW", time: "2h ago", text: "Thanks, that answers it. Closing this one out before the weekend.", likes: 12, liked: true },
]

function CommentRow({ item, onLike }: { item: Item; onLike?: () => void }) {
  return (
    <Comment>
      <CommentAvatar>
        <Avatar size="xs">
          <AvatarFallback>{item.initials}</AvatarFallback>
        </Avatar>
      </CommentAvatar>
      <CommentBody>
        <CommentHeader>
          <CommentMeta>
            <CommentAuthor>{item.name}</CommentAuthor>
            {item.badge && (
              <Badge variant="subtle" size="xs">
                {item.badge}
              </Badge>
            )}
            <CommentTime>{item.time}</CommentTime>
          </CommentMeta>
          <CommentMenu />
        </CommentHeader>
        <CommentContent>
          <p>{item.text}</p>
        </CommentContent>
        <CommentActions>
          <CommentLike liked={item.liked} count={item.likes} onClick={onLike} />
          <CommentReply />
        </CommentActions>
      </CommentBody>
    </Comment>
  )
}

const meta = {
  title: "Components/Comment",
  component: Comment,
  parameters: {
    design: { type: "figma", url: figmaUrl("349:224") },
    docs: {
      description: {
        component: `Wright's Comments set (Comments page: Comment 349:58, Comment input 349:124, Comment menu 349:62, Comment list 349:224), built from Avatar, Badge, Button, Dropdown menu and Input Group. Compose a comment from its parts, put comments in a \`CommentList\`, and add a \`CommentInput\` to post. Install with \`npx shadcn add kaungu/Wright/comment\`. [Open in Figma](${figmaUrl("349:224")})`,
      },
    },
  },
} satisfies Meta<typeof Comment>

export default meta
type Story = StoryObj<typeof meta>

/** A full thread: sort menu and filter, comments you can like, and the input. */
export const Playground: Story = {
  render: function Render() {
    const [list, setList] = useState(items)
    const [sort, setSort] = useState("newest")
    const like = (id: number) =>
      setList((all) => all.map((c) => (c.id === id ? { ...c, liked: !c.liked, likes: c.likes + (c.liked ? -1 : 1) } : c)))
    return (
      <div className="flex w-[400px] flex-col gap-6">
        <CommentInput
          onPost={(text) =>
            setList((all) => [{ id: Date.now(), name: "you", initials: "YO", time: "now", text, likes: 0 }, ...all])
          }
        />
        <CommentList>
          <CommentListToolbar>
            <DropdownMenu>
              <DropdownMenuTrigger render={<FancyButton variant="ghost" size="sm" />}>
                {sort === "newest" ? "Newest" : "Top"}
                <ChevronDownIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-40">
                <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
                  <DropdownMenuRadioItem value="newest">Newest</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <div className="flex items-center gap-3">
              <Checkbox id="holders" />
              <Label htmlFor="holders">Holders</Label>
            </div>
          </CommentListToolbar>
          <CommentListItems>
            {(sort === "top" ? [...list].sort((a, b) => b.likes - a.likes) : list).map((item) => (
              <CommentRow key={item.id} item={item} onLike={() => like(item.id)} />
            ))}
          </CommentListItems>
        </CommentList>
      </div>
    )
  },
}

/** Figma's Liked property, with and without a badge (Show position). */
export const States: Story = {
  render: () => (
    <Grid
      rowLabel="Liked"
      rows={["false", "true"] as const}
      columnLabel="Badge"
      columns={["Off", "On"] as const}
      cell={(liked, badge) => (
        <div className="w-[400px]">
          <CommentRow item={{ ...items[0], liked: liked === "true", badge: badge === "On" ? "Author" : undefined }} />
        </div>
      )}
    />
  ),
}

/** Comment input: empty (Post disabled), filled, and without the sticker button. Tab into it for the focus ring. */
export const Input: Story = {
  render: () => (
    <Grid
      rowLabel="State"
      rows={["empty", "filled", "no sticker"] as const}
      columnLabel="Comment input"
      columns={["400"] as const}
      name={(value) => (value === "400" ? "" : value)}
      cell={(state) => (
        <div className="w-[400px]">
          <CommentInput defaultValue={state === "filled" ? "Holding Up into the close." : ""} sticker={state !== "no sticker"} />
        </div>
      )}
    />
  ),
}
