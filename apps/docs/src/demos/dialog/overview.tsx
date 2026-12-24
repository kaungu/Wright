"use client"

import { FancyButton } from "@/components/ui/fancy-button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function DialogOverview() {
  return (
    <Dialog>
      <DialogTrigger render={<FancyButton variant="outline" />}>Edit customer</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit customer</DialogTitle>
          <DialogDescription>Changes apply to new invoices. Sent invoices keep the old details.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <Field>
            <FieldLabel htmlFor="dialog-name">Company name</FieldLabel>
            <Input id="dialog-name" defaultValue="Acme Ltd" />
          </Field>
          <Field>
            <FieldLabel htmlFor="dialog-email">Billing email</FieldLabel>
            <Input id="dialog-email" type="email" defaultValue="accounts@acme.co.ke" />
          </Field>
        </div>
        <DialogFooter>
          <DialogClose render={<FancyButton variant="outline" />}>Cancel</DialogClose>
          <FancyButton>Save changes</FancyButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
