// The shared interface directory, resolved like scripts/gen.py: $NEXUS_INTERFACE_DIR,
// then the pinned vendor/nexus-interface submodule, then ../interface (the Nexus Prime layout).
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

export function interfaceDir() {
  if (process.env.NEXUS_INTERFACE_DIR) return process.env.NEXUS_INTERFACE_DIR;
  const vendor = join(root, "vendor", "nexus-interface");
  if (existsSync(join(vendor, "theme.toml"))) return vendor;
  return join(root, "..", "interface");
}
