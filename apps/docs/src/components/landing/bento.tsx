import { AskScene, NamesScene, StatesScene, TokenScene } from "~/components/landing/bento-scenes"
import { Reveal } from "~/lib/motion"

const cards = [
  {
    tone: "blue",
    title: "One name, everywhere",
    text: "A Button is a Button in Figma, in React, in your tokens and in the rules your AI tool reads.",
    Scene: NamesScene,
  },
  {
    tone: "yellow",
    title: "Change it once",
    text: "Pick a brand colour and everything that uses it follows, from the glow to the pressed state.",
    Scene: TokenScene,
  },
  {
    tone: "green",
    title: "Ask in your own words",
    text: "Tell your AI tool what you need. It builds with Wright's parts instead of making up its own.",
    Scene: AskScene,
  },
  {
    tone: "pink",
    title: "Every state, already drawn",
    text: "Loading, done, focus and error come with each component, so nobody forgets them.",
    Scene: StatesScene,
  },
]

/** Four large cards: a coloured tray with a drawing in it, and the words underneath. After Ebureau's home page. */
export function Bento() {
  return (
    <ul className="grid gap-6 lg:grid-cols-2 lg:gap-8">
      {cards.map(({ tone, title, text, Scene }, i) => (
        <li key={title}>
          <Reveal amount={0.25} delay={(i % 2) * 0.12} className="site-card flex h-full flex-col gap-7 rounded-[2rem] px-2.5 pt-2.5 pb-9">
            {/* A picture of the parts, so it takes no focus and assistive tech reads the words below instead. */}
            <div inert data-tone={tone} className="site-tray @container flex h-85 items-center justify-center overflow-hidden rounded-3xl p-6 sm:h-100 sm:p-10">
              {/* The widest drawing is about 500px, so they shrink together in a narrow card. */}
              <div className="@max-[510px]:scale-90 @max-[460px]:scale-80 @max-[410px]:scale-70 @max-[350px]:scale-60 @max-[300px]:scale-50">
                <Scene />
              </div>
            </div>
            <div className="flex flex-col items-center gap-3 px-4 text-center sm:px-8">
              <h3 className="text-heading-sm sm:text-heading-md">{title}</h3>
              <p className="max-w-120 text-paragraph-md text-balance text-muted-foreground sm:text-paragraph-lg">{text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}
