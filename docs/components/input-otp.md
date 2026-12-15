# Input OTP

shadcn's Input OTP (built on `input-otp`, vega) in the Input's look, from the Figma kit (Input OTP page in the Alpha file: `InputOTP` `2504:3246` Pattern × State, `InputOTP.Group` `2504:2800`, `InputOTP.Slot` `2504:2651`, `InputOTP.Separator` `2504:2660`). For one-time codes: each character gets its own slot, and the code can be pasted in one go.

```bash
npx shadcn add kaungu/Wright/input-otp
```

```tsx
<InputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>
```

| Figma | Code |
|---|---|
| Pattern 6 digits / 3 + 3 / 2 + 2 + 2 / 4 digits | How you group `InputOTPSlot`s in `InputOTPGroup`s, with `InputOTPSeparator` between groups |
| Slot: 36 square, background-primary, border-secondary, Skeuo/Inset; neighbours share a border | `size-9 bg-background border-input shadow-skeuo-inset`, `border-y border-r` and `first:border-l` |
| Position First / Last: radius-lg on the outer corners | `first:rounded-l-lg last:rounded-r-lg` |
| Char: 4. Paragraph/Small | `text-paragraph-sm` |
| State active: border-focus + focus ring, caret 1 × 16 | `data-active`, blinking caret (`animate-caret-blink`, added to your CSS by the install) |
| State invalid: border-negative + negative ring | `aria-invalid` on each slot |
| State disabled: 50% | `disabled` on `InputOTP` |
| Groups 8 apart (spacing-md); separator 16px minus, content-primary | `gap-2`; `MinusIcon` |

Checked against Figma in Storybook: 0 mismatches.
