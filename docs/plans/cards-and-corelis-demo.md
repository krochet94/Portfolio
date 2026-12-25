# Plan: even project cards + a public CoreLIS demo (2026-12-25, waiting for Carl's OK)

Status: plan only. No code changed.

## Part 1: Project cards (Portfolio repo, Claude, about 45 min)

### Why they look off now
- `.grid3` is 3 columns with `align-items: start`, so each card is only as tall as its own text.
- 4 cards in 3 columns leave TeachSmartSolution alone on row 2.
- Buttons and tags sit right under the text, so they land at different heights in each card.
- Descriptions differ in length (Venzync's is the longest).

### Fix
1. **2 × 2 grid** from 760 px up, 1 column below. Row 1: PhoneAlone | Venzync (both live). Row 2: CoreLIS | TeachSmartSolution. Covers get bigger too.
2. **Equal height per row:** `align-items: stretch`; the card body becomes a flex column.
3. **Bottom-aligned footer:** tags, buttons and the demo-login box move into one footer with `margin-top: auto`, so they line up across each row.
4. **Even text length:** trim each description to about 45 words, same facts, nothing new. The Venzync and PhoneAlone texts get the biggest trim.
5. When a card's highlights or demo box is opened, its row partner grows with it, but its footer stays at the bottom.
6. Check desktop 1280 and 1024, tablet 768 and mobile 375: no overflow, footers aligned.

## Part 2: Public CoreLIS demo with test accounts

### Why the existing staging can't be used
- Staging is shared with QA Lab, and `demo.owner` holds every permission.
- The free PowerSync instance sleeps after 7 idle days. Visitors would get stuck on "Downloading your data…".
- One device ID per organization means a browser used once can break for the next lab.
- A second free Supabase/PowerSync project isn't available: both free slots are used (Venzync + CoreLIS staging). Paid plans would cost about $74 a month.

### Recommended: a browser-only copy, the same recipe as the Venzync demo
Venzync's demo (https://venzync-demo.web.app) solved the same problem, and CoreLIS has the same data layer (`apps/web/src/data/*`: PowerSync SQLite, `connector.ts`, `session.tsx`, `env.ts`). About 19 of the 165 web files touch Supabase.

1. **New folder and repo** `C:\Dev\Projects\corelis-demo`, copied from committed files only (no `.env`, no `docs/`, no `supabase/`, no desktop app). `corelis-v3` is not changed.
2. **No cloud:** tables are `localOnly`, the database gets its own name, and sign-in is local. Supabase, the connector and the `admin-users` function are removed. A `connect-src 'self'` header blocks calls to any other server.
3. **Accounts are checked inside the page, so they are safe to publish.** All four roles: Owner, Front desk, Medtech, Pathologist. Change password and PIN are off. Each one has a button that fills in the sign-in form.
4. **Made-up data only:** "Demo Diagnostic Laboratory", the 8 sample tests, about 20 made-up patients, and requests in every state (unpaid → released, critical value, amended, cancelled with refund), plus low-stock and near-expiry supplies. It reuses `scripts/demo/content.ts` and `scenarios.ts`, run through CoreLIS's own core code so totals and stock agree.
5. **Reset:** a "Reset demo" button, and fresh data on a new day. It only clears that visitor's browser.
6. **Guards:**
   - a "DEMO, made-up data" bar on every page
   - the build fails on `QA-TEST`, real names, Carl's email, or Supabase/PowerSync addresses
   - search engines are told not to list it
   - printing stays Save as PDF
7. **About page:** says honestly what the demo leaves out (live sync between devices, the desktop exe, printers and scanners).
8. **Hosting:** Cloudflare Pages project `corelis-demo` (free, no card; staging already deploys there with wrangler). The address would be `https://corelis-demo.pages.dev`. Fallback: a Firebase Spark site like Venzync's.

**What this means:** every visitor gets a private sandbox. There is no shared data, nobody can see another visitor's entries, and nothing can reach real lab data. That is why the owner role is fine to publish here.

Time: about 3 to 5 h of Claude work (rough guess; CoreLIS has more screens than Venzync: catalog, results, release, printing). It runs in a CoreLIS session, not this one.

### After the demo is live (Portfolio, Claude, about 20 min)
- CoreLIS card: badge changes Private → Live, "Live demo" button, a demo-login box with the 4 accounts and a short note ("Made-up lab data that stays in your browser. Press Reset demo to start over."). "Live demo on request" is removed.
- Add the CoreLIS block in `docs/plans/corelis-and-demo-logins.md`, then build, scan, check layouts, commit, and deploy on Carl's OK.

## Owner tasks (only Carl)
1. Choose the base: **the teal `ui-revamp` branch (recommended, it is the look going live)** or the current `main`.
2. Choose the host: **Cloudflare Pages (recommended)** or Firebase.
3. OK creating the `corelis-demo` folder and its private GitHub repo.
4. OK each deploy, and check the demo once on your phone.

## Build order
1. Part 1, cards: about 45 min, here. It can ship on its own.
2. Part 2, CoreLIS demo: about 3 to 5 h, in a new CoreLIS session (prompt below).
3. CoreLIS card switch: about 20 min, here, after step 2 is live.

## Prompt for the CoreLIS demo session (after OK)
```
In C:\Dev\Projects (new folder corelis-demo): PLAN FIRST, wait for my OK.
Build a public, browser-only CoreLIS demo, following the Venzync demo recipe
(read C:\Dev\Projects\Venzync\docs\plans\demo-environment.md and C:\Dev\Projects\venzync-demo).
Source: C:\Dev\Projects\corelis-v3, branch <ui-revamp|main>, committed files only; never change corelis-v3.
- No cloud: localOnly tables, own DB name, local sign-in, remove Supabase/connector/admin-users, CSP connect-src 'self'.
- Accounts in-page: demo.owner, demo.front, demo.medtech, demo.patho (password = username with "-" e.g. demo-owner); password/PIN change off.
- Made-up data from scripts/demo (Demo Diagnostic Laboratory, ~20 patients, requests in every state), built with CoreLIS core code.
- Reset button + fresh data on a new day; DEMO bar; About page; noindex; build guard (QA-TEST, real names, owner email, Supabase/PowerSync URLs).
- Host: <Cloudflare Pages corelis-demo | Firebase>. Deploy only with my yes.
Commit as my git identity, no AI attribution, never push without my OK. Short numbered replies (ADHD).
```
