import { Input } from "@/components/ui/input"

export default function InputStates() {
  return (
    <div className="grid w-full max-w-80 gap-3">
      <Input placeholder="Placeholder" />
      <Input defaultValue="Filled" />
      <Input defaultValue="Invalid" aria-invalid />
      <Input placeholder="Disabled" disabled />
    </div>
  )
}
