"use client"

import { FancyButton } from "@/components/ui/fancy-button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const terms = Array.from({ length: 12 }, (_, i) => i + 1)

export default function DialogScrolling() {
  return (
    <Dialog>
      <DialogTrigger render={<FancyButton variant="outline" />}>Read terms</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Payout terms</DialogTitle>
          <DialogDescription>Updated 1 December 2026.</DialogDescription>
        </DialogHeader>
        <div className="-mx-6 max-h-72 overflow-y-auto border-y border-border px-6 py-4">
          {terms.map((n) => (
            <p key={n} className="mb-3 text-paragraph-sm text-muted-foreground last:mb-0">
              {n}. Payouts go to the account you verified. We send them on business days, and most arrive within a
              few minutes. If a payout fails, we try again the next business day and email you.
            </p>
          ))}
        </div>
        <DialogFooter showCloseButton>
          <FancyButton>Accept</FancyButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
