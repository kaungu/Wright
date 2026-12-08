import { fileURLToPath } from "node:url"
import type { StorybookConfig } from "@storybook/react-vite"
import tailwindcss from "@tailwindcss/vite"

const registry = fileURLToPath(new URL("../../../registry/wright", import.meta.url))

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-designs", "storybook-addon-pseudo-states"],
  core: { disableTelemetry: true },
  async viteFinal(config) {
    const { mergeConfig } = await import("vite")
    return mergeConfig(config, {
      plugins: [tailwindcss()],
      resolve: {
        // Registry files import "@/lib/utils", as they do once installed in a project.
        alias: { "@": registry },
        // Registry files live outside this package, so resolve their packages from here.
        dedupe: [
          "react",
          "react-dom",
          "@base-ui/react",
          "class-variance-authority",
          "clsx",
          "lucide-react",
          "tailwind-merge",
        ],
      },
      server: { fs: { allow: ["../../.."] } },
    })
  },
}

export default config
