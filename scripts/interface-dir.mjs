// The shared interface directory, resolved like scripts/gen.py: $NEXUS_INTERFACE_DIR,
// then ../interface (the Nexus Prime layout), then the pinned vendor/nexus-interface submodule.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

export function interfaceDir() {
  if (process.env.NEXUS_INTERFACE_DIR) return process.env.NEXUS_INTERFACE_DIR;
  const prime = join(root, "..", "interface");
  if (existsSync(join(prime, "theme.toml"))) return prime;
  return join(root, "vendor", "nexus-interface");
}
