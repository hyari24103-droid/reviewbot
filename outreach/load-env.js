// Shared env loader — handles Windows (\r\n) and Unix (\n) line endings
import { readFileSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

export function loadEnv() {
  const __dir = dirname(fileURLToPath(import.meta.url));
  const envPath = join(__dir, ".env");
  if (!existsSync(envPath)) return;

  readFileSync(envPath, "utf-8")
    .split(/\r?\n/)
    .forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return;
      const idx = trimmed.indexOf("=");
      if (idx === -1) return;
      const key = trimmed.slice(0, idx).trim();
      const val = trimmed.slice(idx + 1).trim();
      if (key) process.env[key] = val;
    });
}
