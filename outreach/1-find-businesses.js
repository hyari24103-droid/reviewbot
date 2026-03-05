#!/usr/bin/env node
/**
 * STEP 1: Find local businesses using Google Maps Places API (New)
 *
 * Usage:
 *   node 1-find-businesses.js --type=restaurant --city="Dallas, TX" --limit=100
 *   node 1-find-businesses.js --type=salon --city="Austin, TX" --limit=50
 *
 * Business types: restaurant, salon, dentist, plumber, electrician, gym, spa, cafe, contractor, autorepair
 * Output: data/businesses.json
 */

import { writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { loadEnv } from "./load-env.js";

loadEnv();
const __dir = dirname(fileURLToPath(import.meta.url));

const API_KEY = process.env.GOOGLE_MAPS_API_KEY;
if (!API_KEY) {
  console.error("❌  GOOGLE_MAPS_API_KEY not set in outreach/.env");
  process.exit(1);
}

const args = Object.fromEntries(
  process.argv
    .slice(2)
    .filter((a) => a.startsWith("--"))
    .map((a) => {
      const idx = a.indexOf("=");
      return [a.slice(2, idx), a.slice(idx + 1)];
    })
);

const BUSINESS_TYPE = args.type || "restaurant";
const CITY = args.city || "Dallas, TX";
const LIMIT = parseInt(args.limit || "100", 10);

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
  hotel: "hotels",
  contractor: "general contractors",
  autorepair: "auto repair shops",
};

const searchQuery = `${QUERY_MAP[BUSINESS_TYPE] || BUSINESS_TYPE} in ${CITY}`;

const FIELD_MASK = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.nationalPhoneNumber",
  "places.websiteUri",
  "places.rating",
  "places.userRatingCount",
  "places.businessStatus",
  "nextPageToken",
].join(",");

async function searchPlaces(query, pageToken = null) {
  const body = { textQuery: query, maxResultCount: 20 };
  if (pageToken) body.pageToken = pageToken;

  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": API_KEY,
      "X-Goog-FieldMask": FIELD_MASK,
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
  } catch {
    return null;
  }
}

function extractCity(address) {
  const parts = address?.split(",") || [];
  return parts[1]?.trim() || CITY.split(",")[0];
}

async function main() {
  console.log(`\n🔍  Searching: "${searchQuery}"`);
  console.log(`📍  Limit: ${LIMIT} businesses\n`);

  const results = [];
  let pageToken = null;
  let page = 1;

  while (results.length < LIMIT) {
    console.log(`  Page ${page}...`);

    let data;
    try {
      data = await searchPlaces(searchQuery, pageToken);
    } catch (err) {
      console.error(`\n❌  API error: ${err.message}`);
      process.exit(1);
    }

    const places = data.places || [];
    console.log(`  Found ${places.length} places`);

    for (const place of places) {
      if (results.length >= LIMIT) break;
      if (place.businessStatus !== "OPERATIONAL") continue;
      if (!place.websiteUri) continue;

      const domain = extractDomain(place.websiteUri);
      if (!domain) continue;

      // Skip big chains (often have generic contact emails, not owner)
      const name = place.displayName?.text || "";
      const chainKeywords = ["mcdonald", "subway", "starbucks", "walmart", "target", "chipotle", "taco bell", "chick-fil", "domino", "pizza hut"];
      if (chainKeywords.some((k) => name.toLowerCase().includes(k))) continue;

      results.push({
        name,
        address: place.formattedAddress || "",
        city: extractCity(place.formattedAddress),
        phone: place.nationalPhoneNumber || null,
        website: place.websiteUri,
        domain,
        rating: place.rating || null,
        reviewCount: place.userRatingCount || 0,
        businessType: BUSINESS_TYPE,
        email: null,
        firstName: null,
        lastName: null,
      });

      process.stdout.write(`\r  ✅  Collected ${results.length}/${LIMIT}`);
    }

    pageToken = data.nextPageToken;
    if (!pageToken || results.length >= LIMIT) break;

    page++;
    await sleep(2000);
  }

  console.log(`\n\n✅  Done. Found ${results.length} businesses with websites.\n`);

  const outPath = join(__dir, "data", "businesses.json");
  writeFileSync(outPath, JSON.stringify(results, null, 2));
  console.log(`💾  Saved to outreach/data/businesses.json`);
  console.log(`\n👉  Next: run node 2-find-emails.js\n`);
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

main().catch((err) => {
  console.error("\n❌  Error:", err.message);
  process.exit(1);
});
