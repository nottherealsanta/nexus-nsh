#!/usr/bin/env node
// Run scripts/gen.py with a Python 3.11+ (tomllib). Nexus Prime used Core's uv-managed Python;
// standalone, use uv when it is installed (`--no-project`, so no pyproject is needed) and the
// system python3 otherwise.
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const script = join(dirname(fileURLToPath(import.meta.url)), "gen.py");
const has = (command) => spawnSync(command, ["--version"], { stdio: "ignore" }).status === 0;
const [command, args] = has("uv")
  ? ["uv", ["run", "--no-project", "python", script]]
  : ["python3", [script]];
const result = spawnSync(command, args, { stdio: "inherit" });
if (result.error) {
  console.error(`gen: could not run ${command}: ${result.error.message}`);
  process.exit(1);
}
process.exit(result.status ?? 1);
