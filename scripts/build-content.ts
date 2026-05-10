/**
 * Build-time script to:
 * 1. Validate slugs (fail on duplicates)
 * 2. Generate content-index.json
 *
 * Run: npx tsx scripts/build-content.ts
 */

import { validateSlugs } from "../src/lib/slug-validator";
import { writeContentIndex } from "../src/lib/content-index";

async function main() {
  console.log("\n🔨 Building content index...\n");

  // Step 1: Validate slugs
  try {
    validateSlugs();
  } catch (error) {
    console.error((error as Error).message);
    process.exit(1);
  }

  // Step 2: Generate content index
  writeContentIndex();

  console.log("\n✅ Content build complete.\n");
}

main().catch((err) => {
  console.error("Build failed:", err);
  process.exit(1);
});
