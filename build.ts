import Bun from "bun";
import { existsSync, rmSync } from "node:fs";

if (existsSync("./dist")) {
  rmSync("./dist", { recursive: true });
}

const result = await Bun.build({
  entrypoints: ["./src/index.ts"],
  outdir: "./dist",
  target: "bun",
});

if (!result.success) {
  console.error("Build failed", result.logs);
  process.exit(1);
}
