import { defineConfig } from "astro/config";

const base = process.env.VERCEL === "1" ? "/" : "/chandigarh-home-health-care";

export default defineConfig({
  site: "https://mihir7556-maker.github.io",
  base,
  trailingSlash: "always",
});
