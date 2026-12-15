import { Input } from "@/components/ui/input"

export default function InputTypes() {
  return (
    <div className="grid w-full max-w-80 gap-3">
      <Input type="password" defaultValue="correct horse" aria-label="Password" />
      <Input type="number" defaultValue={42} aria-label="Quantity" />
      <Input type="file" aria-label="Attachment" />
    </div>
  )
}
