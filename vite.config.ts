// The Lovable wrapper supplies the TanStack Start, React, Tailwind, path-alias and Nitro plugins.
// For GitHub Pages we build a fully prerendered static site and use Nitro's Node preset
// during the build so the prerender crawler can execute locally in GitHub Actions.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { nitro } from "nitro/vite";

const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    prerender: {
      enabled: true,
      autoSubfolderIndex: true,
      autoStaticPathsDiscovery: true,
      crawlLinks: true,
      failOnError: true,
    },
  },
  vite: {
    base: isGitHubPagesBuild ? "/thymos-reading-circle/" : "/",
    plugins: [nitro({ preset: "node-server" })],
  },
});
