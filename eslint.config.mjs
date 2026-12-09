// Lint rules from Next.js: catches common React and Next.js mistakes.
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  // Generated files are written by Convex, so we don't lint them.
  { ignores: ["convex/_generated/**", ".next/**", "node_modules/**"] },
];

export default config;
