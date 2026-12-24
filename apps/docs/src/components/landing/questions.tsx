import Link from "next/link"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { installation, links } from "~/lib/links"

const linkClass = "text-content-brand underline-offset-4 hover:underline"

const questions = [
  {
    q: "Is Wright free?",
    a: "Yes. The components, the tokens and the AI rules are open source under the MIT licence, so you can use them in personal and paid work.",
  },
  {
    q: "Is it ready for a live product?",
    a: "Not yet. Wright is in alpha: some parts are missing, and names and styles can still change. Try it, and wait for v1.0 before you rely on it.",
  },
  {
    q: "What do I need to use it?",
    a: (
      <>
        React 19 and Tailwind CSS 4, in a project set up for shadcn/ui.{" "}
        <Link href={installation} className={linkClass}>Installation</Link> has each step.
      </>
    ),
  },
  {
    q: "How is it different from shadcn/ui?",
    a: "Wright is built on shadcn/ui and keeps its names, so shadcn examples still work. It adds a Figma kit that matches the code, brand colours, status colours, more sizes, and a page for each component that says when to use it.",
  },
  {
    q: "Do I need Figma?",
    a: "No. The components install on their own. The kit is there so designers and developers work with the same parts.",
  },
  {
    q: "Which AI tools does it work with?",
    a: "Claude Code, Codex, Cursor and GitHub Copilot have a setup prompt of their own, and there is one for any other tool.",
  },
]

export function Questions() {
  return (
    <div className="mx-auto grid max-w-280 gap-10 lg:grid-cols-[1fr_1.6fr]">
      <div>
        <h2 className="text-heading-lg text-balance sm:text-heading-2xl">Good to know before you start</h2>
        <p className="mt-4 max-w-72 text-paragraph-lg text-muted-foreground">
          Something else?{" "}
          <a href={links.issues} target="_blank" rel="noreferrer" className={linkClass}>
            Ask on GitHub
          </a>
          .
        </p>
      </div>
      <Accordion defaultValue={["0"]}>
        {questions.map((item, i) => (
          <AccordionItem key={item.q} value={String(i)}>
            <AccordionTrigger className="py-5 text-label-lg">{item.q}</AccordionTrigger>
            <AccordionContent className="max-w-140 text-paragraph-md text-muted-foreground">{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
