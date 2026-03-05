# ReviewBot Cold Outreach — Setup Guide

Everything you need to go from zero to sending 100+ personalized cold emails per day.
**Estimated setup time: 45 minutes (once). Then it runs itself.**

---

## What This Does

1. **Script 1** — Finds local businesses (restaurants, salons, etc.) in any city using Google Maps
2. **Script 2** — Finds the owner's email address using Hunter.io
3. **Script 3** — Exports a CSV ready to upload to Instantly.ai
4. **Instantly.ai** — Sends the emails with warmup, follow-ups, and reply detection on autopilot

---

## One-Time Setup (do this first)

### 1. Get a Cold Email Domain (~$10, one-time)
**Do NOT send cold email from your main domain.** It will get flagged.

Buy a similar domain on Namecheap or GoDaddy:
- reviewbot-app.com
- tryreviewbot.com
- getreviewbot.com
- reviewbot.io

Then set up:
- 1 Gmail or Google Workspace account on that domain ($6/month)
- Forward it to your real email so replies land in your inbox

---

### 2. Set Up Instantly.ai ($37/month)
1. Go to [instantly.ai](https://instantly.ai) → sign up
2. Connect your new cold email address (the one from step 1)
3. Turn on **email warmup** — let it run for **2 weeks before sending** (critical)
4. Create a new Campaign → name it "ReviewBot - [Business Type] - [City]"
5. Add your email sequences from `sequences/[type].md`
6. Set schedule: Mon–Fri, 8am–5pm, max 30 emails/day to start

**Instantly.ai campaign settings:**
- Daily sending limit: 30/day (increase after 2 weeks to 50)
- Stop on reply: YES
- Track opens: YES
- Unsubscribe link: add `{{unsubscribe}}` at bottom of each email
- Sending gaps: 3–5 minutes between emails (random)

---

### 3. Get API Keys

#### Google Maps Places API (free)
1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a project (or use existing)
3. Enable: **Places API**
4. Go to Credentials → Create API Key
5. Copy the key → paste into `outreach/.env` as `GOOGLE_MAPS_API_KEY`

> **Cost:** First $200/month is free = ~10,000 business lookups/month = more than enough

#### Hunter.io API (free or $49/month)
1. Go to [hunter.io](https://hunter.io) → sign up free
2. Dashboard → API → copy your API key
3. Paste into `outreach/.env` as `HUNTER_API_KEY`

> **Free plan:** 25 email searches/month
> **Starter plan ($49/month):** 500 searches = 500 leads/month

---

## Running the Scripts

```bash
# Navigate to the outreach folder
cd c:\Users\ahmad\reviewbot\outreach

# STEP 1: Find businesses
# --type: restaurant | salon | dentist | plumber | electrician | gym | spa | contractor | autorepair
# --city: any city name
# --limit: how many businesses to find (start with 50)

node 1-find-businesses.js --type=restaurant --city="Dallas, TX" --limit=50
node 1-find-businesses.js --type=salon --city="Austin, TX" --limit=50

# STEP 2: Find their emails
node 2-find-emails.js

# (If on free Hunter plan, add --limit=25 to respect quota)
node 2-find-emails.js --limit=25

# STEP 3: Export to CSV
node 3-export-csv.js

# Output: outreach/data/instantly-import.csv
```

---

## Importing to Instantly.ai

1. Instantly.ai → Leads → Import CSV
2. Upload `outreach/data/instantly-import.csv`
3. Map columns:
   - `email` → Email
   - `first_name` → First Name
   - `last_name` → Last Name
   - `company_name` → Company
   - `city`, `rating`, `review_count`, `business_type` → Custom Variables (create these)
4. Assign leads to your campaign
5. Launch 🚀

---

## Email Sequences

| File | Use for |
|---|---|
| `sequences/restaurants.md` | Restaurants, cafes, bars, food |
| `sequences/salons.md` | Hair salons, beauty studios, spas, nail bars |
| `sequences/dental.md` | Dental, medical, therapy, chiropractic |
| `sequences/contractors.md` | Plumbers, electricians, HVAC, auto repair |
| `sequences/generic.md` | Everything else, or mixed campaigns |

Copy the email text directly into Instantly.ai's sequence editor. Use the variable names exactly as shown (e.g. `{{first_name}}`, `{{company_name}}`).

---

## Week-by-Week Plan

| Week | Action | Goal |
|---|---|---|
| Week 1–2 | Set up domain + Instantly warmup (don't send yet) | Domain reputation |
| Week 2 | Run scripts for 1 city + 1 business type (50 leads) | First CSV ready |
| Week 3 | Launch campaign at 30 emails/day | First replies |
| Week 4 | Follow up on replies, onboard first customers | Revenue |
| Month 2 | Scale to 3 cities, 3 types, 50 emails/day | $2,000+ MRR target |

---

## What Good Looks Like

| Metric | Target |
|---|---|
| Open rate | 40–60% |
| Reply rate | 3–8% |
| Positive reply rate | 1–3% |
| Trial signups per 100 emails | 2–5 |

At 50 emails/day × 3% positive reply = ~1.5 interested leads/day = ~10/week.
Convert 30% → 3 new customers/week → $87–$147 MRR added each week.

---

## Staying Legal (CAN-SPAM Compliant)

✅ Every email has a clear unsubscribe option
✅ Your real name is in every email
✅ No deceptive subject lines
✅ Physical address in footer (your city is fine)
✅ Stop sending immediately when someone replies "unsubscribe"
✅ B2B outreach to business owners = legal in US, UK, Australia

---

## Troubleshooting

**"No emails found" for most businesses**
→ Small local businesses often don't have indexed emails. Hunter.io works best for businesses with a real website. Try filtering for businesses with 50+ reviews (means they're established).

**Low open rates (<30%)**
→ Your domain needs more warmup time. Let Instantly run warmup for 2 more weeks before sending.

**High bounce rate (>5%)**
→ Hunter.io email quality varies. Upgrade to Hunter's paid plan which includes email verification.

**No replies after 100 emails**
→ Test new subject lines. Short ones (3–5 words) consistently outperform long ones. Try: "quick question" or "{{company_name}}"
