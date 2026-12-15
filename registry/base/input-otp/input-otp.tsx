"use client"

// shadcn/ui Input OTP (input-otp), Base UI build, vega style, with Wright's tokens and text style.
// Figma: Wright UI Kit — Alpha, Input OTP page (InputOTP 2504:3246, InputOTP.Group 2504:2800,
//   InputOTP.Slot 2504:2651, InputOTP.Separator 2504:2660).
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/input-otp.tsx, with the
//   cn-input-otp classes from apps/v4/registry/styles/style-vega.css written in.
// Structure and data-slot names are upstream's. Wright changes classes only, to match the Input:
//   slot       36 square, background-primary + border-secondary with the Skeuo/Inset shadow, the outer corners
//              radius-lg (10), 4. Paragraph/Small (upstream: transparent, input/30 in dark, shadow-xs, radius-md)
//   active     border-focus + the 3px border-focus-ring; invalid: border-negative + border-negative-focus-ring
//   group      8 apart (spacing-md); the separator is a 16px minus in content-primary
//   caret      1 × 16 in content-primary, blinking
import * as React from "react"
import { OTPInput, OTPInputContext } from "input-otp"
import { MinusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn(
        "gap-2 flex items-center has-disabled:opacity-50",
        containerClassName
      )}
      spellCheck={false}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn(
        "has-aria-invalid:ring-border-negative-focus-ring has-aria-invalid:border-destructive rounded-lg has-aria-invalid:ring-3 flex items-center",
        className
      )}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        "border-input bg-background text-foreground data-[active=true]:border-ring data-[active=true]:ring-border-focus-ring data-[active=true]:aria-invalid:ring-border-negative-focus-ring aria-invalid:border-destructive data-[active=true]:aria-invalid:border-destructive size-9 border-y border-r text-paragraph-sm shadow-skeuo-inset transition-all outline-none first:rounded-l-lg first:border-l last:rounded-r-lg data-[active=true]:ring-3 relative flex items-center justify-center data-[active=true]:z-10",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-caret-blink bg-foreground h-4 w-px duration-1000" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      className="text-foreground [&_svg:not([class*='size-'])]:size-4 flex items-center"
      role="separator"
      {...props}
    >
      <MinusIcon />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
