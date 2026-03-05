#!/usr/bin/env node
/**
 * STEP 2: Find business owner emails using Hunter.io
 *
 * Reads:  data/businesses.json
 * Writes: data/businesses-enriched.json
 *
 * Usage:
 *   node 2-find-emails.js
 *   node 2-find-emails.js --limit=25   (respect free tier: 25/month)
 */

import { readFileSync, writeFileSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { loadEnv } from "./load-env.js";

loadEnv();
const __dir = dirname(fileURLToPath(import.meta.url));

const HUNTER_KEY = process.env.HUNTER_API_KEY;
if (!HUNTER_KEY) {
  console.error("❌  HUNTER_API_KEY not set in outreach/.env");
  process.exit(1);
}

const args = Object.fromEntries(
  process.argv
    .slice(2)
    .filter((a) => a.startsWith("--"))
    .map((a) => a.replace("--", "").split("="))
);

const LIMIT = parseInt(args.limit || "999", 10);

// Priority roles to look for (owner first, then manager, etc.)
const OWNER_ROLES = [
  "owner", "founder", "co-founder", "director", "president",
  "ceo", "managing director", "principal", "partner", "proprietor",
  "manager", "general manager", "operator",
];

function pickBestContact(emails) {
  if (!emails || emails.length === 0) return null;

  // Try to find an owner/founder first
  for (const role of OWNER_ROLES) {
    const match = emails.find(
      (e) =>
        e.position?.toLowerCase().includes(role) ||
        e.department?.toLowerCase().includes(role)
    );
    if (match) return match;
  }

  // Fall back to first verified email
  const verified = emails.find((e) => e.verification?.status === "valid");
  if (verified) return verified;

  // Fall back to first result
  return emails[0];
}

async function findEmail(domain) {
  const url = `https://api.hunter.io/v2/domain-search?domain=${domain}&api_key=${HUNTER_KEY}&limit=10`;
  const res = await fetch(url);
  const data = await res.json();

  if (data.errors) {
    const err = data.errors[0]?.details || "Unknown error";
    if (err.includes("quota")) throw new Error("QUOTA_EXCEEDED");
    return null;
  }

  const emails = data.data?.emails || [];
  const contact = pickBestContact(emails);
  if (!contact) return null;

  return {
    email: contact.value,
    firstName: contact.first_name || null,
    lastName: contact.last_name || null,
    position: contact.position || null,
  };
}

async function main() {
  const inputPath = join(__dir, "data", "businesses.json");
  if (!existsSync(inputPath)) {
    console.error("❌  data/businesses.json not found. Run step 1 first.");
    process.exit(1);
  }

  const businesses = JSON.parse(readFileSync(inputPath, "utf-8"));
  const toProcess = businesses.slice(0, LIMIT);

  console.log(`\n📧  Finding emails for ${toProcess.length} businesses...\n`);

  let found = 0;
  let skipped = 0;
  let failed = 0;
  let quotaExceeded = false;

  for (let i = 0; i < toProcess.length; i++) {
    const biz = toProcess[i];

    if (quotaExceeded) {
      skipped++;
      continue;
    }

    process.stdout.write(
      `\r  [${i + 1}/${toProcess.length}] ${biz.name.slice(0, 35).padEnd(35)} `
    );

    try {
      const contact = await findEmail(biz.domain);
      if (contact) {
        biz.email = contact.email;
        biz.firstName = contact.firstName || "there";
        biz.lastName = contact.lastName || "";
        biz.position = contact.position;
        found++;
        process.stdout.write(`✅  ${contact.email}`);
      } else {
        skipped++;
        process.stdout.write(`⏭   no email found`);
      }
    } catch (err) {
      if (err.message === "QUOTA_EXCEEDED") {
        quotaExceeded = true;
        console.log(`\n\n⚠️   Hunter.io quota exceeded. Saving progress...`);
      } else {
        failed++;
        process.stdout.write(`❌  ${err.message}`);
      }
    }

    await sleep(300); // stay within rate limits
  }

  const enriched = businesses.filter((b) => b.email);

  console.log(`\n\n📊  Results:`);
  console.log(`    ✅  Emails found: ${found}`);
  console.log(`    ⏭   Skipped (no email): ${skipped}`);
  console.log(`    ❌  Errors: ${failed}`);
  console.log(`    📬  Ready to send: ${enriched.length}\n`);

  const outPath = join(__dir, "data", "businesses-enriched.json");
  writeFileSync(outPath, JSON.stringify(businesses, null, 2));
  console.log(`💾  Saved to outreach/data/businesses-enriched.json`);
  console.log(`\n👉  Next: run node 3-export-csv.js\n`);

  if (quotaExceeded) {
    console.log(
      `💡  Hunter.io free plan: 25 searches/month. Upgrade at hunter.io for more.\n`
    );
  }
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

main().catch((err) => {
  console.error("\n❌  Error:", err.message);
  process.exit(1);
});
