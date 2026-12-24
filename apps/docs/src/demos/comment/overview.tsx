"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { FancyButton } from "@/components/ui/fancy-button"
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
} from "@/components/ui/comment"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type Item = { id: number; name: string; initials: string; src?: string; time: string; text: string; likes: number; liked: boolean; badge?: string }

const initial: Item[] = [
  { id: 1, name: "quietmoon", initials: "QM", src: "/demo/mesh-1.svg", time: "5h ago", text: "The price here doesn’t match the exchange charts I’m watching. Which feed settles this?", likes: 0, liked: false },
  { id: 2, name: "harbourlight", initials: "HL", src: "/demo/mesh-2.svg", time: "4h ago", text: "Same question. The docs link to the settlement source.", likes: 3, liked: false, badge: "Author" },
  { id: 3, name: "northwind", initials: "NW", time: "2h ago", text: "Thanks, that answers it.", likes: 12, liked: true },
]

export default function CommentOverview() {
  const [items, setItems] = React.useState(initial)
  const [sort, setSort] = React.useState("newest")
  const sorted = sort === "newest" ? [...items].reverse() : [...items].sort((a, b) => b.likes - a.likes)

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <CommentInput
        onPost={(text) =>
          setItems((list) => [...list, { id: Date.now(), name: "you", initials: "YO", time: "Just now", text, likes: 0, liked: false }])
        }
      />
      <CommentList>
        <CommentListToolbar>
          <DropdownMenu>
            <DropdownMenuTrigger render={<FancyButton variant="ghost" size="xs" />}>
              {sort === "newest" ? "Newest" : "Top"}
              <ChevronDownIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
                <DropdownMenuRadioItem value="newest">Newest</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </CommentListToolbar>
        <CommentListItems>
          {sorted.map((item) => (
            <Comment key={item.id}>
              <CommentAvatar>
                <Avatar size="xs">
                  {item.src && <AvatarImage src={item.src} alt="" />}
                  <AvatarFallback>{item.initials}</AvatarFallback>
                </Avatar>
              </CommentAvatar>
              <CommentBody>
                <CommentHeader>
                  <CommentMeta>
                    <CommentAuthor>{item.name}</CommentAuthor>
                    {item.badge && <Badge size="xs">{item.badge}</Badge>}
                    <CommentTime>{item.time}</CommentTime>
                  </CommentMeta>
                  <CommentMenu />
                </CommentHeader>
                <CommentContent>
                  <p>{item.text}</p>
                </CommentContent>
                <CommentActions>
                  <CommentLike
                    liked={item.liked}
                    count={item.likes}
                    onClick={() =>
                      setItems((list) =>
                        list.map((c) => (c.id === item.id ? { ...c, liked: !c.liked, likes: c.likes + (c.liked ? -1 : 1) } : c))
                      )
                    }
                  />
                  <CommentReply />
                </CommentActions>
              </CommentBody>
            </Comment>
          ))}
        </CommentListItems>
      </CommentList>
    </div>
  )
}
