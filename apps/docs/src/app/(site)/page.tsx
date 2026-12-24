import type { Metadata } from "next"
import { BlocksIcon, BoxIcon, HeartHandshakeIcon, MessageCircleQuestionIcon, PaletteIcon, SparklesIcon } from "lucide-react"

import { AiSetup } from "~/components/landing/ai-setup"
import { Ask } from "~/components/landing/ask"
import { Bento } from "~/components/landing/bento"
import { Customise } from "~/components/landing/customise"
import { Gallery } from "~/components/landing/gallery"
import { Hero } from "~/components/landing/hero"
import { Inside } from "~/components/landing/inside"
import { Products } from "~/components/landing/products"
import { Questions } from "~/components/landing/questions"
import { Section, SectionHeading } from "~/components/landing/section"
import { RailSeparator } from "~/components/site/rail"
import { highlight } from "~/lib/highlight"
import { Reveal } from "~/lib/motion"
import { agentRules, componentCount, demoSource, setupPrompts, tokenCount, tokenRows } from "~/lib/site"

export const metadata: Metadata = {
  title: { absolute: "Wright: the right design system" },
  description:
    "A free, open-source design system for dashboards, websites and AI products: a Figma kit, React components on Base UI and rules for AI tools, all with the same names.",
}

/** The sign-in example's code after each request, with the lines that request added marked. */
async function signInSteps() {
  // The examples sit on one page, so their ids are numbered. The code reads better without the number.
  const steps = [1, 2, 3].map((n) => demoSource(`landing/sign-in-${n}`).replaceAll(`email-${n}`, "email"))
  return Promise.all(
    steps.map((code, i) => {
      const before = new Set(i ? steps[i - 1].split("\n") : code.split("\n"))
      const added = code.split("\n").flatMap((line, n) => (before.has(line) ? [] : [n + 1]))
      return highlight(code, "tsx", added)
    })
  )
}

export default async function LandingPage() {
  const components = componentCount()
  return (
    <>
      <Hero components={components} />
      <div className="mt-20 lg:mt-24">
        <Products
          components={components}
          tokenCount={tokenCount()}
          code={await highlight(demoSource("landing/invoice"))}
          tokens={tokenRows()}
          rules={agentRules()}
        />
      </div>

      <RailSeparator icon={<SparklesIcon />} className="mt-16 lg:mt-24" />
      <Section id="ai" className="scroll-mt-10">
        <SectionHeading icon={<SparklesIcon />} label="Build with AI" title="Say what you need. Get it in Wright.">
          Your AI tool learns <b>the parts</b>, <b>the tokens</b> and <b>the rules</b>, so what it builds matches what you designed.
        </SectionHeading>
        <Ask code={await signInSteps()} />
        <Reveal amount={0.15} className="mt-6 lg:mt-8">
          <AiSetup prompts={setupPrompts()} />
        </Reveal>
      </Section>

      <RailSeparator icon={<HeartHandshakeIcon />} className="mt-16 lg:mt-24" />
      <Section>
        <SectionHeading icon={<HeartHandshakeIcon />} label="Why Wright" title="Design and code that finally agree">
          Nobody has to translate a design into code by eye. <b>Both sides use the same parts.</b>
        </SectionHeading>
        <div className="mt-12 lg:mt-16">
          <Bento />
        </div>
      </Section>

      <Section className="px-0 sm:px-0 lg:pt-28">
        <Inside />
      </Section>

      <Section>
        <SectionHeading icon={<PaletteIcon />} label="Make it yours" title="One screen, day or night, in your colour">
          Drag the line across, then pick a colour. <b>The layout never changes</b>, only the values behind it.
        </SectionHeading>
        <Customise />
      </Section>

      <RailSeparator icon={<BoxIcon />} className="mt-16 lg:mt-24" />
      <Section>
        <SectionHeading icon={<BlocksIcon />} label="Components" title={`${components} components, each with its own page`}>
          Every page says <b>when to use it</b> and what to use instead, before it shows you how.
        </SectionHeading>
        <Gallery components={components} />
      </Section>

      <RailSeparator icon={<MessageCircleQuestionIcon />} className="mt-12 lg:mt-16" />
      <Section>
        <Questions />
      </Section>
    </>
  )
}
