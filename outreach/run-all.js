#!/usr/bin/env node
/**
 * ReviewBot — Master Outreach Automation
 *
 * Runs the full pipeline automatically:
 *   1. Finds businesses across all configured cities + types
 *   2. Finds owner emails via Hunter.io
 *   3. Exports a ready-to-upload CSV for Instantly.ai
 *
 * Usage:
 *   node run-all.js
 *   node run-all.js --dry-run   (find businesses only, skip email lookup)
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { loadEnv } from "./load-env.js";

loadEnv();

const __dir = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dir, "data");
if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR);

// ─────────────────────────────────────────────────────────────────────────────
//  ✏️  CONFIGURE YOUR TARGETS HERE
// ─────────────────────────────────────────────────────────────────────────────

const CONFIG = {
  // Cities to target (add as many as you want)
  cities: [
    "Dallas, TX",
    "Austin, TX",
    "Houston, TX",
    "San Antonio, TX",
    "Fort Worth, TX",
  ],

  // Business types to search (pick from the list below)
  // Available: restaurant, cafe, salon, spa, dentist, plumber,
  //            electrician, hvac, gym, contractor, autorepair
  types: [
    "restaurant",
    "salon",
    "dentist",
    "contractor",
  ],

  // How many businesses to find per city+type combination
  // 20 = safe/fast | 50 = good volume | 100 = max per search
  limitPerSearch: 20,

  // Max Hunter.io lookups per run (free plan = 25/month, paid = 500)
  maxEmailLookups: 25,
};

// ─────────────────────────────────────────────────────────────────────────────
//  Internal config — don't change unless you know what you're doing
// ─────────────────────────────────────────────────────────────────────────────

const GOOGLE_KEY = process.env.GOOGLE_MAPS_API_KEY;
const HUNTER_KEY = process.env.HUNTER_API_KEY;

const QUERY_MAP = {
  restaurant: "restaurants",
  cafe: "cafes and coffee shops",
  salon: "hair salons and beauty salons",
  spa: "spas and massage",
  dentist: "dental offices",
  plumber: "plumbing companies",
  electrician: "electricians",
  hvac: "HVAC companies",
  gym: "gyms and fitness centers",
  contractor: "general contractors",
  autorepair: "auto repair shops",
};

const CHAINS = [
  "mcdonald", "subway", "starbucks", "walmart", "target", "chipotle",
  "taco bell", "chick-fil", "domino", "pizza hut", "olive garden",
  "applebee", "ihop", "denny", "burger king", "wendy", "kfc",
];

const args = process.argv.slice(2);
const DRY_RUN = args.includes("--dry-run");

// ─────────────────────────────────────────────────────────────────────────────
//  Google Maps
// ─────────────────────────────────────────────────────────────────────────────

async function searchPlaces(query, pageToken = null) {
  const body = { textQuery: query, maxResultCount: 20 };
  if (pageToken) body.pageToken = pageToken;

  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": GOOGLE_KEY,
      "X-Goog-FieldMask": [
        "places.id",
        "places.displayName",
        "places.formattedAddress",
        "places.nationalPhoneNumber",
        "places.websiteUri",
        "places.rating",
        "places.userRatingCount",
        "places.businessStatus",
        "nextPageToken",
      ].join(","),
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error?.message || `HTTP ${res.status}`);
  }
  return res.json();
}

function extractDomain(website) {
  if (!website) return null;
  try {
    const url = new URL(website.startsWith("http") ? website : `https://${website}`);
    return url.hostname.replace("www.", "");
  } catch { return null; }
}

function extractCity(address) {
  const parts = address?.split(",") || [];
  return parts[1]?.trim() || "";
}

async function findBusinesses(type, city, limit) {
  const query = `${QUERY_MAP[type] || type} in ${city}`;
  const results = [];
  let pageToken = null;

  while (results.length < limit) {
    const data = await searchPlaces(query, pageToken);
    const places = data.places || [];

    for (const place of places) {
      if (results.length >= limit) break;
      if (place.businessStatus !== "OPERATIONAL") continue;
      if (!place.websiteUri) continue;

      const name = place.displayName?.text || "";
      if (CHAINS.some((c) => name.toLowerCase().includes(c))) continue;

      const domain = extractDomain(place.websiteUri);
      if (!domain) continue;

      results.push({
        name,
        address: place.formattedAddress || "",
        city: extractCity(place.formattedAddress) || city.split(",")[0],
        phone: place.nationalPhoneNumber || null,
        website: place.websiteUri,
        domain,
        rating: place.rating || null,
        reviewCount: place.userRatingCount || 0,
        businessType: type,
        email: null,
        firstName: null,
        lastName: null,
      });
    }

    pageToken = data.nextPageToken;
    if (!pageToken || results.length >= limit) break;
    await sleep(2000);
  }

  return results;
}

// ─────────────────────────────────────────────────────────────────────────────
//  Hunter.io
// ─────────────────────────────────────────────────────────────────────────────

const OWNER_ROLES = [
  "owner", "founder", "co-founder", "director", "president",
  "ceo", "managing director", "principal", "partner", "proprietor",
  "manager", "general manager",
];

function pickBestContact(emails) {
  if (!emails?.length) return null;
  for (const role of OWNER_ROLES) {
    const match = emails.find((e) => e.position?.toLowerCase().includes(role));
    if (match) return match;
  }
  return emails.find((e) => e.verification?.status === "valid") || emails[0];
}

async function findEmail(domain) {
  const url = `https://api.hunter.io/v2/domain-search?domain=${domain}&api_key=${HUNTER_KEY}&limit=10`;
  const res = await fetch(url);
  const data = await res.json();

  if (data.errors) {
    const msg = data.errors[0]?.details || "error";
    if (msg.includes("quota")) throw new Error("QUOTA_EXCEEDED");
    return null;
  }

  const contact = pickBestContact(data.data?.emails || []);
  if (!contact) return null;

  return {
    email: contact.value,
    firstName: contact.first_name || "there",
    lastName: contact.last_name || "",
    position: contact.position || null,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
//  CSV export
// ─────────────────────────────────────────────────────────────────────────────

function toCSV(businesses) {
  const headers = ["email", "first_name", "last_name", "company_name", "website", "city", "rating", "review_count", "business_type"];
  const esc = (v) => {
    const s = String(v ?? "");
    return s.includes(",") || s.includes('"') ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const rows = [
    headers.join(","),
    ...businesses
      .filter((b) => b.email)
      .map((b) =>
        [b.email, b.firstName || "there", b.lastName || "", b.name, b.domain,
         b.city, b.rating ? `${b.rating} stars` : "", b.reviewCount || "", b.businessType]
          .map(esc).join(",")
      ),
  ];
  return rows.join("\n");
}

// ─────────────────────────────────────────────────────────────────────────────
//  Main
// ─────────────────────────────────────────────────────────────────────────────

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

function loadExisting() {
  const p = join(DATA_DIR, "businesses.json");
  return existsSync(p) ? JSON.parse(readFileSync(p, "utf-8")) : [];
}

async function main() {
  if (!GOOGLE_KEY) { console.error("❌  GOOGLE_MAPS_API_KEY not set in outreach/.env"); process.exit(1); }
  if (!HUNTER_KEY && !DRY_RUN) { console.error("❌  HUNTER_API_KEY not set in outreach/.env"); process.exit(1); }

  const { cities, types, limitPerSearch, maxEmailLookups } = CONFIG;
  const totalSearches = cities.length * types.length;

  console.log("\n╔══════════════════════════════════════════════════╗");
  console.log("║       ReviewBot — Outreach Automation            ║");
  console.log("╚══════════════════════════════════════════════════╝\n");
  console.log(`📍  Cities:  ${cities.join(", ")}`);
  console.log(`🏪  Types:   ${types.join(", ")}`);
  console.log(`🔢  Searches: ${totalSearches} (${limitPerSearch} leads each)`);
  console.log(`📧  Email lookups: up to ${maxEmailLookups}`);
  if (DRY_RUN) console.log(`🔍  DRY RUN — skipping email lookup\n`);
  console.log("");

  // ── Step 1: Find businesses ──────────────────────────────────────────────
  console.log("━━━  STEP 1: Finding businesses  ━━━━━━━━━━━━━━━━━━━━\n");

  const existing = loadExisting();
  const seenDomains = new Set(existing.map((b) => b.domain));
  const allBusinesses = [...existing];
  let newFound = 0;
  let searchNum = 0;

  for (const city of cities) {
    for (const type of types) {
      searchNum++;
      const label = `[${searchNum}/${totalSearches}] ${type} in ${city}`;
      process.stdout.write(`  ${label}...`);

      try {
        const results = await findBusinesses(type, city, limitPerSearch);
        const fresh = results.filter((b) => !seenDomains.has(b.domain));
        fresh.forEach((b) => { seenDomains.add(b.domain); allBusinesses.push(b); });
        newFound += fresh.length;
        console.log(` ✅  +${fresh.length} new (${results.length - fresh.length} dupes skipped)`);
      } catch (err) {
        console.log(` ❌  ${err.message}`);
      }

      await sleep(500);
    }
  }

  writeFileSync(join(DATA_DIR, "businesses.json"), JSON.stringify(allBusinesses, null, 2));

  console.log(`\n✅  Total businesses: ${allBusinesses.length} (${newFound} new this run)\n`);

  if (DRY_RUN) {
    console.log("🔍  Dry run complete — skipped email lookup.");
    console.log(`💾  Data saved to outreach/data/businesses.json\n`);
    return;
  }

  // ── Step 2: Find emails ──────────────────────────────────────────────────
  console.log("━━━  STEP 2: Finding emails  ━━━━━━━━━━━━━━━━━━━━━━━\n");

  const needEmail = allBusinesses.filter((b) => !b.email).slice(0, maxEmailLookups);
  console.log(`  Looking up ${needEmail.length} emails (${allBusinesses.filter((b) => b.email).length} already found)\n`);

  let emailFound = 0;
  let emailSkipped = 0;
  let quotaHit = false;

  for (let i = 0; i < needEmail.length; i++) {
    const biz = needEmail[i];
    if (quotaHit) break;

    process.stdout.write(`  [${i + 1}/${needEmail.length}] ${biz.name.slice(0, 38).padEnd(38)} `);

    try {
      const contact = await findEmail(biz.domain);
      if (contact) {
        biz.email = contact.email;
        biz.firstName = contact.firstName;
        biz.lastName = contact.lastName;
        biz.position = contact.position;
        emailFound++;
        console.log(`✅  ${contact.email}`);
      } else {
        emailSkipped++;
        console.log(`⏭   not found`);
      }
    } catch (err) {
      if (err.message === "QUOTA_EXCEEDED") {
        quotaHit = true;
        console.log(`⚠️   Hunter.io quota hit — saving progress`);
      } else {
        emailSkipped++;
        console.log(`❌  ${err.message}`);
      }
    }

    await sleep(350);
  }

  writeFileSync(join(DATA_DIR, "businesses.json"), JSON.stringify(allBusinesses, null, 2));

  const withEmail = allBusinesses.filter((b) => b.email);
  console.log(`\n✅  Emails found this run: ${emailFound}`);
  console.log(`📬  Total leads with emails: ${withEmail.length}\n`);

  // ── Step 3: Export CSV ───────────────────────────────────────────────────
  console.log("━━━  STEP 3: Exporting CSV  ━━━━━━━━━━━━━━━━━━━━━━━━\n");

  const csv = toCSV(allBusinesses);
  const csvPath = join(DATA_DIR, "instantly-import.csv");
  writeFileSync(csvPath, csv);

  // Summary by type
  const byType = withEmail.reduce((acc, b) => { acc[b.businessType] = (acc[b.businessType] || 0) + 1; return acc; }, {});
  Object.entries(byType).forEach(([t, n]) => console.log(`  ${t.padEnd(15)} ${n} leads`));

  console.log(`\n💾  CSV saved: outreach/data/instantly-import.csv`);

  if (quotaHit) {
    console.log(`\n⚠️   Hunter.io quota reached. Run again tomorrow for more emails.`);
    console.log(`    Upgrade at hunter.io for 500 lookups/month ($49)\n`);
  }

  console.log("\n╔══════════════════════════════════════════════════╗");
  console.log(`║  ✅  ${String(withEmail.length).padEnd(4)} leads ready in instantly-import.csv   ║`);
  console.log("║                                                  ║");
  console.log("║  Next: Upload CSV to Instantly.ai → Leads        ║");
  console.log("╚══════════════════════════════════════════════════╝\n");
}

main().catch((err) => {
  console.error("\n❌  Fatal error:", err.message);
  process.exit(1);
});
