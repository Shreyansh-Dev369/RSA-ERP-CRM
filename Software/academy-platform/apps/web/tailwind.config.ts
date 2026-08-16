import type { Config } from "tailwindcss";
export default { content: ["./index.html", "./src/**/*.{ts,tsx}"], theme: { extend: { colors: { ink: "var(--ink)", sky: "var(--sky)", cloud: "var(--cloud)" } } }, plugins: [] } satisfies Config;
