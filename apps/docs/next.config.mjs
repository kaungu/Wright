import createMDX from "@next/mdx"

/** @type {import("next").NextConfig} */
const nextConfig = {
  // A static site: every page is built to HTML, so it can be hosted anywhere.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
}

const withMDX = createMDX({
  options: {
    // Plugin names as strings, so Turbopack can load them.
    remarkPlugins: [["remark-gfm"]],
    rehypePlugins: [["rehype-slug"]],
  },
})

export default withMDX(nextConfig)
