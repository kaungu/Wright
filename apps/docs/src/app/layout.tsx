import type { Metadata } from "next"

import "./globals.css"

import { SiteMotion } from "~/lib/motion"

export const metadata: Metadata = {
  title: { default: "Wright: the right design system", template: "%s · Wright" },
  description:
    "Wright is an open-source design system: foundations, principles and Base UI components on shadcn/ui, with a matching Figma kit and AI agent rules.",
}

// Sets the theme and brand colour before the page paints, so a dark-mode visit doesn't flash white.
const themeScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("wright-theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))d.classList.add("dark");d.dataset.brand=localStorage.getItem("wright-brand")||"blue"}catch(e){}})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-brand="blue" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Satoshi Variable from Fontshare and Geist Mono from Google Fonts, loaded at view time. */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@1&display=swap" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400..700&display=swap"
        />
        {/* Parts of the landing page start hidden and move in. Without JavaScript they just show. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}[data-tone] [style]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body>
        <SiteMotion>{children}</SiteMotion>
      </body>
    </html>
  )
}
