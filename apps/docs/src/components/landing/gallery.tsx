import Link from "next/link"
import { BoldIcon, CopyIcon, ItalicIcon, MailIcon, TrashIcon, UnderlineIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { FeaturedIcon } from "@/components/ui/featured-icon"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Spinner } from "@/components/ui/spinner"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

function Tile({ title, slug, className, children }: { title: string; slug: string; className?: string; children: React.ReactNode }) {
  return (
    <li className={cn("flex flex-col bg-background", className)}>
      <div className="flex h-44 items-center justify-center overflow-hidden px-6">{children}</div>
      <Link
        href={`/components/${slug}/`}
        className="flex h-12 items-center justify-between border-t border-border px-6 text-label-sm text-muted-foreground outline-none transition-colors hover:bg-background-secondary hover:text-foreground focus-visible:ring-3 focus-visible:ring-border-focus-ring focus-visible:ring-inset"
      >
        {title}
      </Link>
    </li>
  )
}

/** Eight components, live, each with the way to its page. Phones show four, because the full list comes next. */
export function Gallery() {
  return (
    <ul className="grid gap-px border-t border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
      <Tile title="Button" slug="button">
        <div className="flex flex-col items-center gap-3">
          <Button>Save changes</Button>
          <Button variant="outline" disabled>
            <Spinner />
            Saving
          </Button>
        </div>
      </Tile>
      <Tile title="Input OTP" slug="input-otp">
        <InputOTP maxLength={4} aria-label="One-time code">
          <InputOTPGroup>
            {[0, 1, 2, 3].map((i) => (
              <InputOTPSlot key={i} index={i} />
            ))}
          </InputOTPGroup>
        </InputOTP>
      </Tile>
      <Tile title="Toggle group" slug="toggle-group">
        <ToggleGroup variant="outline" spacing={0} multiple defaultValue={["bold"]} aria-label="Text style">
          <ToggleGroupItem value="bold" aria-label="Bold"><BoldIcon /></ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="Italic"><ItalicIcon /></ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="Underline"><UnderlineIcon /></ToggleGroupItem>
        </ToggleGroup>
      </Tile>
      <Tile title="Avatar" slug="avatar">
        <AvatarGroup>
          {[1, 2, 3].map((n) => (
            <Avatar key={n}>
              <AvatarImage src={`/demo/mesh-${n}.svg`} alt="" />
              <AvatarFallback>W</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount>+5</AvatarGroupCount>
        </AvatarGroup>
      </Tile>
      <Tile title="Radio group" slug="radio-group" className="max-sm:hidden">
        <RadioGroup className="w-auto" defaultValue="card" aria-label="Pay with">
          {[
            ["card", "Card"],
            ["mpesa", "M-Pesa"],
            ["bank", "Bank transfer"],
          ].map(([value, label]) => (
            <div key={value} className="flex items-center gap-3">
              <RadioGroupItem value={value} id={`gallery-${value}`} />
              <Label htmlFor={`gallery-${value}`}>{label}</Label>
            </div>
          ))}
        </RadioGroup>
      </Tile>
      <Tile title="Featured icon" slug="featured-icon" className="max-sm:hidden">
        <div className="flex gap-3">
          <FeaturedIcon variant="solid" data-intent="brand" size="md"><MailIcon /></FeaturedIcon>
          <FeaturedIcon variant="subtle" data-intent="brand" size="md"><MailIcon /></FeaturedIcon>
          <FeaturedIcon variant="outline" size="md"><MailIcon /></FeaturedIcon>
        </div>
      </Tile>
      <Tile title="Progress" slug="progress" className="max-sm:hidden">
        <Progress value={40} className="w-full max-w-48">
          <ProgressLabel>Uploading</ProgressLabel>
          <ProgressValue />
        </Progress>
      </Tile>
      <Tile title="Button group" slug="button-group" className="max-sm:hidden">
        <ButtonGroup aria-label="Actions">
          <Button variant="outline"><CopyIcon />Copy</Button>
          <Button variant="outline" size="icon-sm" aria-label="Delete"><TrashIcon /></Button>
        </ButtonGroup>
      </Tile>
    </ul>
  )
}
