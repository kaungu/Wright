import { Button } from "@/components/ui/button"

const colours = ["blue", "red", "orange", "yellow", "green", "purple"]

export default function ButtonBrandColours() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {colours.map((colour) => (
        // data-brand can sit on the button or on any parent, such as a page or a product area.
        <div key={colour} data-brand={colour}>
          <Button variant="brand" className="capitalize">
            {colour}
          </Button>
        </div>
      ))}
    </div>
  )
}
