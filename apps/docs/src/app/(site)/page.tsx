import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { AiSetup } from "~/components/landing/ai-setup"
import { Directory } from "~/components/landing/directory"
import { Gallery } from "~/components/landing/gallery"
import { Hero } from "~/components/landing/hero"
import { Inside } from "~/components/landing/inside"
import { Pillars } from "~/components/landing/pillars"
import { Playground } from "~/components/landing/playground"
import { Questions } from "~/components/landing/questions"
import { Section, SectionHeading } from "~/components/landing/section"
import { introduction } from "~/lib/links"
import { componentCount, setupPrompts, tokenCount } from "~/lib/site"

export const metadata: Metadata = {
  title: { absolute: "Wright: the right design system" },
  description:
    "A free, open-source design system for dashboards, websites and AI products: a Figma kit, React components on Base UI and rules for AI tools, all with the same names.",
}

export default function LandingPage() {
  const components = componentCount()
  return (
    <>
      <Hero />
      <Section>
        <Pillars components={components} tokens={tokenCount()} />
      </Section>
      <Section>
        <SectionHeading title="Change it in Figma, know it in code">
          Figma's properties line up with the props in code, so nobody has to translate. This is one button, seen from
          both sides. Try it.
        </SectionHeading>
        <Playground />
      </Section>
      <Section id="ai" className="scroll-mt-16">
        <SectionHeading title="Teach your AI tool to use Wright">
          One prompt sets Wright up in your project and gives your tool the rules, so what it builds matches what you
          designed.
        </SectionHeading>
        <AiSetup prompts={setupPrompts()} />
      </Section>
      <Section>
        <SectionHeading title="Finished down to the focus ring">
          The parts that usually get left for later come with each component.
        </SectionHeading>
        <Inside />
      </Section>
      <Section>
        <SectionHeading
          title={`${components} components, each with its own page`}
          action={
            <Button variant="outline" render={<Link href={introduction} />} nativeButton={false}>
              Read the docs
              <ArrowRightIcon />
            </Button>
          }
        >
          Every page says when to use a component and what to use instead, before it shows you how.
        </SectionHeading>
        <Gallery />
        <Directory />
      </Section>
      <Section>
        <Questions />
      </Section>
    </>
  )
}
