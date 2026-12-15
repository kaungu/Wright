import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select"

export default function NativeSelectOverview() {
  return (
    <NativeSelect aria-label="Status" className="w-56" defaultValue="">
      <NativeSelectOption value="" disabled>
        Select status
      </NativeSelectOption>
      <NativeSelectOptGroup label="Open">
        <NativeSelectOption value="todo">Todo</NativeSelectOption>
        <NativeSelectOption value="in-progress">In progress</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Closed">
        <NativeSelectOption value="done">Done</NativeSelectOption>
        <NativeSelectOption value="cancelled">Cancelled</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  )
}
