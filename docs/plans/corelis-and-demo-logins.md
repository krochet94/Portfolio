# Plan: CoreLIS card + demo logins (2026-12-25, waiting for Carl's OK)

Status: plan only. No code changed. Nothing is pushed.

## What I found

| Project | Live demo | Demo/test accounts that exist | Safe to show publicly? |
|---|---|---|---|
| PhoneAlone (updated 2026-12-29) | https://phonealone.web.app (checkout stops before payment; Stripe not on) | `demo@phonealone.test` (shopper), `demo-admin@phonealone.test` (read-only admin), both `demo12345`; never `admin1`/`customer1` | **Yes, both demo accounts.** Shopper is locked (profile, password, private reviews); demo admin: API refuses every write (`functions/src/middleware/auth.js`). Hourly reset. Allow-listed in `scripts/check-public.mjs` |
| CoreLIS | Staging only: https://corelis-1t3.pages.dev, shared with QA Lab | `demo.owner/front/medtech/patho` in "Demo Diagnostic Laboratory" on staging | **No, not yet** (see B) |
| Venzync (added 2026-12-25) | https://venzync-demo.web.app: separate web-only copy, data only in the visitor's browser, Reset demo button, no server | `demo.owner`, `demo.manager` (already shown on the demo's own sign-in page) | **Yes, both.** Owner is OK here because the whole demo is a sandbox with no shared data |
| TeachSmartSolution | No public link (Private badge) | none known | No. Keep it Private, no demo |

Facts that drive the plan:
- **CoreLIS is already on the portfolio** (`src/content.ts`, cover `public/img/cover-corelis.webp`, 3D desk hotspot). So this is a review and small upgrade, not a new card.
- CoreLIS has no git remote, so there is no Code link. Go-live is pending; the UI revamp is on branch `ui-revamp`, not merged.
- CoreLIS `demo.owner` holds the `*` permission (full owner). The demo was built for presenter-led demos, reset by hand from Carl's PC (`pnpm demo:reset`). Staging is shared with QA users, the free PowerSync instance sleeps after 7 idle days, and one browser keeps one device ID per organization.
- PhoneAlone admin can delete users, products and reviews (`/admin/*` routes). A shared customer can change its own password (`/password/update`, Firebase client call) and profile (`/me/update`), which would lock out every other visitor. Customers can post reviews (`PUT /review`) that show publicly.

## Part A: Demo login block (the new feature)

### A1. Where and how it looks
- **Per-project block inside the project card**, under the links, so it sits next to "Live site". No separate page, no hero panel.
- Collapsed by default: a small button "Try the demo login". It opens a `#09415a` card with a white border (same as the other cards), Raleway, no new colours.
- Inside: role label ("Demo customer"), email and password in monospace with a copy button each (reuse the copy-email logic), then one or two short notes.
- PhoneAlone notes (only true things): "Stripe test mode, no real charges. Card 4242 4242 4242 4242, any future date, any CVC." Add "Demo data resets nightly" only once that reset exists.
- Data model in `src/content.ts`: optional `demo?: { accounts: { role; email; password }[]; notes: string[] }` on `Project`. Projects without `demo` show nothing.

### A2. Which projects get an entry
- **PhoneAlone: yes, one demo customer only.** Never `admin1`, and never `customer1` (its password is Carl's own). Carl creates a new account such as `demo@phonealone.test` with a fresh password used nowhere else.
- Before it goes live, PhoneAlone needs these guards (PhoneAlone repo, its own session):
  1. Demo account lock: hide Update Profile / Update Password for the demo uid, and `/me/update` refuses it.
  2. Nightly reset (scheduled function): restore the demo user's password, name and email; delete its reviews and old orders. This also undoes a password change made through the Firebase client.
  3. Existing guards stay: rate limits, maxInstances 3, $10 billing kill switch.
  4. If Stripe ever goes live, remove the demo block first.
- **CoreLIS: no login for now** (see B).
- **TeachSmartSolution: none.** Real business workflow app, no public demo.

### A3. Safety rules (apply to every entry)
1. Only dedicated demo accounts with least privilege. No admin or owner unless that whole instance is a throwaway sandbox.
2. Never real passwords, real client or patient data, or production logins.
3. **GitHub Pages is public and git history is permanent.** Any password shown is public forever, even if removed later. So the account itself must be harmless; changing the password later does not undo the leak.
4. Each entry needs an abuse guard (lock + reset). No guard, no entry.
5. Build check: scan `dist/` and `src/content.ts` so the demo block holds no `admin`, `owner` or `qa-test` account, and keep the existing scan for linkedin.com, vitura, canview.

## Part B: CoreLIS card

### B1. Where it fits
Stays second in the list (PhoneAlone → CoreLIS → TeachSmartSolution), same card layout, accent `#2dd4bf` (matches the teal revamp), Private badge, desk hotspot unchanged.

### B2. What it says
Current copy matches the code and docs (checked against CoreLIS `CLAUDE.md`, `STATUS.md`, `packages/core`). Proposed small changes:
- Add highlight: "Released results are amended with a reason, never overwritten, and sensitive actions go to an activity log." (`results.ts`, `activity-log.ts`, rules R13/R14)
- Add highlight: "Permission-based roles; only result release needs sign-off." (`permissions.ts`, `roles.ts`)
- Keep the "Third build" line and dates. No user counts, no employer names, no go-live claim.
- Links: none now. Add a quiet "Demo on request" link that scrolls to Contact.
- Do not link the staging URL. It is QA staging, not a public demo.

### B3. Screenshots or renders
- Keep the current Blender cover (navy palette, already rebuilt). No new render needed.
- Optional, after the revamp is merged: 2–3 screenshots of the teal UI from the demo lab (made-up patients). Each checked for no `QA-TEST` text, no real names, no owner email. This needs a small gallery in the card (+45 min).

### B4. Public CoreLIS demo login: prerequisites (later, CoreLIS repo, not this plan's build)
Only if Carl wants visitors to sign in themselves:
1. A separate demo Supabase + PowerSync project, not the QA staging.
2. Seeded only with made-up data (reuse `scripts/demo`).
3. Public accounts front desk, medtech and pathologist only; no `*` owner, invites and user admin off.
4. Scheduled reset (nightly) and a keep-awake ping for the free PowerSync instance.
5. Fix one device ID per organization.
Until all five exist, CoreLIS shows no demo login.

## Owner tasks (only Carl)
1. Pick CoreLIS mode: **A. no login, "Demo on request" (recommended)** or B. public demo later (needs B4).
2. Say yes or no to running the PhoneAlone guards (A2 1–2) in a PhoneAlone session, then deploy them.
3. Create `demo@phonealone.test` (customer) with a fresh password used nowhere else, then put it in `src/content.ts` yourself, or send it in chat knowing it becomes public.
4. Sign in once as the demo customer and confirm it cannot reach `/admin`.
5. OK the portfolio push and deploy.

## Build steps (Claude, after OK)
1. `demo` type + PhoneAlone entry with a password placeholder in `src/content.ts`: 15 min
2. `DemoLogin` component (collapse, copy buttons, notes) in the card: 45 min
3. CoreLIS copy changes + "Demo on request" link: 20 min
4. Build, bundle scans (A3 rule 5), desktop 1024 + mobile 375 check: 30 min
5. Update `STATUS.md`, commit (krochet94, no attribution): 10 min
Total about 2 h. PhoneAlone guards are separate: about 1.5 h in that repo. The demo block ships only after they are deployed.
