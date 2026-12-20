// ESLint for the whole repo: the registry components, Storybook, the website and the scripts.
// Checks correctness and accessibility only; formatting rules stay off.
import js from "@eslint/js"
import nextPlugin from "@next/eslint-plugin-next"
import jsxA11y from "eslint-plugin-jsx-a11y"
import react from "eslint-plugin-react"
import reactHooks from "eslint-plugin-react-hooks"
import storybook from "eslint-plugin-storybook"
import globals from "globals"
import tseslint from "typescript-eslint"

export default tseslint.config(
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/storybook-static/**",
      "**/.next/**",
      "apps/docs/out/**",
      "apps/docs/.wright/**",
      "**/next-env.d.ts",
      // Snippets pasted into Figma plugin-API calls (use_figma), not modules.
      "scripts/figma/**",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs,ts,tsx,jsx}"],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
  },
  {
    files: ["**/*.{tsx,jsx}"],
    ...react.configs.flat.recommended,
    ...react.configs.flat["jsx-runtime"],
    settings: { react: { version: "detect" } },
  },
  {
    files: ["**/*.{tsx,jsx}"],
    plugins: { "react-hooks": reactHooks, "jsx-a11y": jsxA11y },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.flatConfigs.recommended.rules,
      // TypeScript checks props; shadcn components don't use propTypes.
      "react/prop-types": "off",
      // Base UI's `render={<a />}` and wrapper components (`<a {...props} />`) pass the content in
      // as children, which these two rules can't see, so every Base UI link would fail them.
      "jsx-a11y/anchor-has-content": "off",
      "jsx-a11y/heading-has-content": "off",
      // Label is a wrapper; the control is linked where Label is used (htmlFor or nesting).
      "jsx-a11y/label-has-associated-control": "off",
      // React Compiler advice from react-hooks 7. Worth fixing over time, but the patterns it
      // flags (setting state after mount, as shadcn's Carousel does) work, so it warns.
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/immutability": "warn",
    },
  },
  {
    files: ["apps/docs/**/*.{ts,tsx}"],
    plugins: { "@next/next": nextPlugin },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs["core-web-vitals"].rules,
    },
    settings: { next: { rootDir: "apps/docs" } },
  },
  {
    files: ["apps/docs/**/*.{ts,tsx}"],
    rules: {
      // The site is a static export with unoptimised images, so next/image adds nothing.
      "@next/next/no-img-element": "off",
      // The App Router root layout loads the fonts for every page; this rule is for the old pages/ router.
      "@next/next/no-page-custom-font": "off",
    },
  },
  {
    // shadcn's own code, kept as upstream ships it so the weekly shadcn diff stays clean.
    files: ["registry/base/**/*.tsx"],
    rules: {
      // InputGroupAddon focuses its input on click; keyboard users tab to the input itself.
      "jsx-a11y/click-events-have-key-events": "off",
      "jsx-a11y/no-noninteractive-element-interactions": "off",
    },
  },
  {
    files: ["apps/storybook/stories/**/*.tsx"],
    rules: {
      // Stories use placeholder links (href="#") and autofocus to show the focused state.
      "jsx-a11y/anchor-is-valid": "off",
      "jsx-a11y/no-autofocus": "off",
    },
  },
  {
    // Runs inside Figma through the Figma connector, where `figma` is the plugin API.
    files: ["packages/tokens/scripts/figma-export.js"],
    languageOptions: { globals: { figma: "readonly" } },
  },
  ...storybook.configs["flat/recommended"],
  {
    rules: {
      // Unused names starting with _ are deliberate; some shadcn files import React without using it.
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^(_|React$)", caughtErrorsIgnorePattern: "^_" },
      ],
    },
  },
)
