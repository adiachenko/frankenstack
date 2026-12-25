// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// https://astro.build/config
export default defineConfig({
  site: "https://frankenstack.vercel.app",
  redirects: {
    "/": "/guides/introduction/",
  },
  integrations: [
    starlight({
      title: "Frankenstack",
      description:
        "Laravel-ready FrankenPHP Docker image with classic and worker modes, runtime-configurable PHP settings, and bundled developer tooling.",
      logo: {
        light: "./src/assets/logo-light.svg",
        dark: "./src/assets/logo-dark.svg",
        alt: "",
      },
      head: [
        {
          tag: "link",
          attrs: { rel: "preconnect", href: "https://fonts.googleapis.com" },
        },
        {
          tag: "link",
          attrs: {
            rel: "preconnect",
            href: "https://fonts.gstatic.com",
            crossorigin: "",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "stylesheet",
            href: "https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..700&family=JetBrains+Mono:wght@400;500&display=swap",
          },
        },
      ],
      customCss: ["./src/styles/custom.css"],
      components: {
        ThemeSelect: "./src/components/ThemeSelect.astro",
      },
      expressiveCode: {
        themes: ["github-light-default", "github-dark-default"],
        styleOverrides: {
          borderRadius: "0.5rem",
          borderWidth: "1px",
          borderColor: "var(--sl-color-hairline)",
          codeBackground: "var(--fs-code-bg)",
          codeFontFamily: "var(--__sl-font-mono)",
          codeFontSize: "0.84375rem",
          codeLineHeight: "1.65",
          codePaddingBlock: "0.95rem",
          codePaddingInline: "1.15rem",
          frames: {
            frameBoxShadowCssValue: "none",
            editorBackground: "var(--fs-code-bg)",
            editorTabBarBackground: "var(--fs-code-header-bg)",
            editorTabBarBorderBottomColor: "var(--sl-color-hairline-light)",
            editorActiveTabBackground: "var(--fs-code-bg)",
            editorActiveTabIndicatorTopColor: "transparent",
            editorActiveTabIndicatorBottomColor: "var(--sl-color-accent)",
            terminalBackground: "var(--fs-code-bg)",
            terminalTitlebarBackground: "var(--fs-code-header-bg)",
            terminalTitlebarBorderBottomColor: "var(--sl-color-hairline-light)",
            terminalTitlebarDotsOpacity: "0.22",
            inlineButtonBackground: "var(--sl-color-bg)",
            inlineButtonBackgroundIdleOpacity: "0.9",
            inlineButtonBackgroundHoverOrFocusOpacity: "1",
            inlineButtonBorder: "var(--sl-color-hairline)",
            inlineButtonBorderOpacity: "1",
            inlineButtonForeground: "var(--sl-color-gray-3)",
            tooltipSuccessBackground: "var(--sl-color-accent)",
            tooltipSuccessForeground: "#ffffff",
          },
        },
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/adiachenko/frankenstack",
        },
      ],
      sidebar: [
        { label: "Guides", autogenerate: { directory: "guides" } },
        { label: "Concepts", autogenerate: { directory: "concepts" } },
        { label: "Reference", autogenerate: { directory: "reference" } },
      ],
    }),
  ],
});
