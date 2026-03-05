#!/usr/bin/env node
/**
 * STEP 3: Export to Instantly.ai CSV format
 *
 * Reads:  data/businesses-enriched.json
 * Writes: data/instantly-import.csv
 *
 * Usage:
 *   node 3-export-csv.js
 *   node 3-export-csv.js --type=restaurant   (filter by business type)
 */

import { readFileSync, writeFileSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));

const args = Object.fromEntries(
  process.argv
    .slice(2)
    .filter((a) => a.startsWith("--"))
    .map((a) => a.replace("--", "").split("="))
);

const FILTER_TYPE = args.type || null;

// Instantly.ai CSV columns
// Custom variables map to {{business_name}}, {{rating}}, etc. in your sequences
const CSV_HEADERS = [
  "email",
  "first_name",
  "last_name",
  "company_name",
  "website",
  "city",
  "rating",
  "review_count",
  "business_type",
];

function escapeCSV(val) {
  if (val === null || val === undefined) return "";
  const str = String(val);
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function toCSVRow(fields) {
  return fields.map(escapeCSV).join(",");
}

function ratingLabel(rating) {
  if (!rating) return "your";
  if (rating >= 4.5) return "impressive";
  if (rating >= 4.0) return "solid";
  if (rating >= 3.5) return "decent";
  return "your";
}

async function main() {
  const inputPath = join(__dir, "data", "businesses-enriched.json");
  if (!existsSync(inputPath)) {
    console.error("❌  data/businesses-enriched.json not found. Run steps 1 and 2 first.");
    process.exit(1);
  }

  let businesses = JSON.parse(readFileSync(inputPath, "utf-8"));

  // Only include businesses with emails
  businesses = businesses.filter((b) => b.email);

  // Optional filter by type
  if (FILTER_TYPE) {
    businesses = businesses.filter((b) => b.businessType === FILTER_TYPE);
    console.log(`\n🔍  Filtered to type: ${FILTER_TYPE}`);
  }

  if (businesses.length === 0) {
    console.error("❌  No businesses with emails found.");
    process.exit(1);
  }

  console.log(`\n📄  Exporting ${businesses.length} leads to CSV...\n`);

  const rows = [
    toCSVRow(CSV_HEADERS),
    ...businesses.map((b) =>
      toCSVRow([
        b.email,
        b.firstName || "there",
        b.lastName || "",
        b.name,
        b.domain,
        b.city,
        b.rating ? `${b.rating} stars` : "",
        b.reviewCount ? `${b.reviewCount} reviews` : "",
        b.businessType,
      ])
    ),
  ];

  const csvContent = rows.join("\n");
  const outPath = join(__dir, "data", "instantly-import.csv");
  writeFileSync(outPath, csvContent);

  console.log(`✅  Exported ${businesses.length} leads`);
  console.log(`💾  Saved to outreach/data/instantly-import.csv\n`);

  // Summary by business type
  const byType = businesses.reduce((acc, b) => {
    acc[b.businessType] = (acc[b.businessType] || 0) + 1;
    return acc;
  }, {});

  console.log("📊  Breakdown by type:");
  Object.entries(byType).forEach(([type, count]) => {
    console.log(`    ${type.padEnd(15)} ${count} leads`);
  });

  console.log(`\n👉  Next steps:`);
  console.log(`    1. Open Instantly.ai → Leads → Import CSV`);
  console.log(`    2. Upload: outreach/data/instantly-import.csv`);
  console.log(`    3. Map columns: email, first_name, last_name, company_name + custom vars`);
  console.log(`    4. Assign to your campaign and launch\n`);
}

main().catch((err) => {
  console.error("\n❌  Error:", err.message);
  process.exit(1);
});
