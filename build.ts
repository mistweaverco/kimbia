import type { BuildConfig } from "bun";

const buildConfig: BuildConfig = {
  entrypoints: ["./src/index.ts"],
  outdir: "./dist",
  target: "node",
  format: "cjs",
  minify: false,
  sourcemap: false,
  naming: "cli.cjs",
  external: [
    // Node.js built-ins should be external
    "child_process",
    "fs",
    "path",
    "readline",
  ],
};

console.log("Building CLI with Bun...");
const result = await Bun.build(buildConfig);

if (!result.success) {
  console.error("Build failed:");
  for (const log of result.logs) {
    console.error(log);
  }
  process.exit(1);
}

console.log("Build completed successfully!");
console.log(`Output: ${result.outputs[0]?.path}`);
