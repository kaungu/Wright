import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar"

const people = [
  { src: "/demo/mesh-1.svg", initials: "AW", name: "Amani Wanjiru" },
  { src: "/demo/mesh-2.svg", initials: "JO", name: "Jo Otieno" },
  { src: "/demo/mesh-3.svg", initials: "KM", name: "Kofi Mensah" },
  { src: "/demo/mesh-4.svg", initials: "LN", name: "Lindiwe Ndlovu" },
]

export default function AvatarGroupDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <AvatarGroup>
        {people.map((p) => (
          <Avatar key={p.initials}>
            <AvatarImage src={p.src} alt={p.name} />
            <AvatarFallback>{p.initials}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
      <span className="text-paragraph-xs text-muted-foreground">7 people are editing</span>
    </div>
  )
}
