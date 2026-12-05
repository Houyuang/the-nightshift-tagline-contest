// Nightshift tagline entry — prints entry.txt byte-for-byte to stdout.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const taglinePath = join(here, "entry.txt");

// Write every byte, waiting for the stream to drain if it fills up.
async function writeAll(chunk: Buffer): Promise<void> {
  if (process.stdout.write(chunk)) return;
  await new Promise<void>((resolve) => process.stdout.once("drain", resolve));
}

try {
  const bytes = readFileSync(taglinePath);
  await writeAll(bytes);
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Failed to read ${taglinePath}: ${reason}\n`);
  process.exit(1);
}
