import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    q: "Is Wright free to use?",
    a: "Yes. Wright is open source under the MIT licence, so you can use it in personal and commercial products.",
  },
  {
    q: "Do I need the Figma kit to use the components?",
    a: "No. The components install with the shadcn CLI on their own. The kit helps designers use the same parts and tokens.",
  },
  {
    q: "Which component library does Wright build on?",
    a: "Base UI, through shadcn/ui's Base UI build. Command is the one exception: it still uses cmdk.",
  },
]

export default function AccordionOverview() {
  return (
    <Accordion defaultValue={["item-0"]} className="w-full max-w-md">
      {faqs.map((item, i) => (
        <AccordionItem key={item.q} value={`item-${i}`}>
          <AccordionTrigger>{item.q}</AccordionTrigger>
          <AccordionContent>{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
