---
name: Čo Kde Kam Migration
overview: Transform the StoryReader/audio create-t3-turbo monorepo into Čo? Kde? Kam? by removing the audio story domain, porting [V0Design](V0Design) into the Next.js consumer app, mirroring flows in Expo with shared types/validators, and replacing the DB/API with an event-centric model.
todos:
  - id: phase2-cleanup
    content: Rename @storyreader→@cokdekam; delete audio player, story admin/API/validators, RevenueCat; update branding/config
    status: completed
  - id: domain-db-api
    content: Add events Drizzle schema + migration; event-router tRPC + Zod validators; mock seed from V0 data
    status: completed
  - id: web-v0-port
    content: Port V0 theme + all routes/components into apps/nextjs; wire tRPC; replace /admin/stories with /admin/events
    status: completed
  - id: expo-parity
    content: Rebuild Expo tabs/screens with NativeWind tokens matching V0; remove player; wire tRPC
    status: completed
  - id: shared-extract
    content: Centralize types, categories, cities, filter logic, promotion plans in packages/validators
    status: completed
  - id: final-polish
    content: Dead code removal, README/metadata, typecheck/lint; archive V0Design
    status: completed
isProject: false
---

# Čo? Kde? Kam? — Monorepo migration plan

## Phase 1 audit (current state)

### Repo structure

```mermaid
flowchart TB
  subgraph apps [Apps]
    nextjs["apps/nextjs\nNext.js 15 — admin + API host"]
    expo["apps/expo\nExpo Router — Audio Príbehy mobile"]
  end
  subgraph packages [Packages]
    api["packages/api — tRPC"]
    db["packages/db — Drizzle"]
    auth["packages/auth — Better Auth"]
    ui["packages/ui — shadcn web"]
    validators["packages/validators — Zod"]
  end
  subgraph external [Outside workspace]
    v0["V0Design/\nNext.js 16 prototype"]
    docs["docs/HighLevelOverview.md"]
  end
  nextjs --> api
  expo --> api
  api --> db
  api --> auth
  nextjs --> ui
  v0 -.->|design source| nextjs
```

| Area             | Path                                                     | Current state                                                                                                    |
| ---------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Web app          | [`apps/nextjs`](apps/nextjs)                             | Placeholder `/`, auth pages, **story admin** at `/admin/stories/*`, tRPC + UploadThing (audio + image)           |
| Mobile app       | [`apps/expo`](apps/expo)                                 | **Audio Príbehy** — tabs Domov/Objaviť/Moje/Profil, global `expo-audio` player, story detail, RevenueCat paywall |
| API              | [`packages/api`](packages/api)                           | Routers: `auth`, `story`, `user`, `purchase` — playback, credits, chapters, shelf                                |
| DB               | [`packages/db`](packages/db)                             | Drizzle: `stories` (+ `audioUrl`), `playback_history`, credits, subscriptions, story purchases                   |
| Design prototype | [`V0Design`](V0Design)                                   | **Complete Slovak event UI** — not in `pnpm-workspace.yaml`                                                      |
| Product spec     | [`docs/HighLevelOverview.md`](docs/HighLevelOverview.md) | Target product (matches V0)                                                                                      |

Workspace scope is still **`@storyreader`** everywhere (legacy audiobook product).

---

### What will be deleted (audio / story domain)

**Expo — remove entirely**

- [`apps/expo/src/player/`](apps/expo/src/player/) — global player, mini-player, queue
- [`apps/expo/src/components/player/`](apps/expo/src/components/player/), story/home/my/purchase components
- [`apps/expo/src/app/story/`](apps/expo/src/app/story/), [`paywall.tsx`](apps/expo/src/app/paywall.tsx)
- Hooks: `usePlaybackProgressPersistence`, `useStoryPrefetch*`, `useStoryListAccessMap`, `homeCatalogQuery`, `previewUtils`, `sessionCreditSync`, `revenuecat.ts`
- [`apps/expo/docs/audio-player-spec.md`](apps/expo/docs/audio-player-spec.md)
- Dependency: `expo-audio`; iOS `UIBackgroundModes: ["audio"]`

**Next.js admin — remove**

- [`apps/nextjs/src/app/admin/stories/`](apps/nextjs/src/app/admin/stories/) (all CRUD, weekly-free, types)
- [`apps/nextjs/src/components/admin/AddStoryForm.tsx`](apps/nextjs/src/components/admin/AddStoryForm.tsx), `ChapteredStoryForm.tsx`, `ConvertToChapteredDialog.tsx`
- [`apps/nextjs/src/features/story/`](apps/nextjs/src/features/story/)
- [`apps/nextjs/src/app/api/cron/weekly-free/`](apps/nextjs/src/app/api/cron/weekly-free/)
- UploadThing **`audioUploader`** in [`apps/nextjs/src/app/api/uploadthing/core.ts`](apps/nextjs/src/app/api/uploadthing/core.ts)

**API — remove**

- [`packages/api/src/router/story-router.ts`](packages/api/src/router/story-router.ts) and [`purchase-router.ts`](packages/api/src/router/purchase-router.ts)
- Services: `storyService`, `playbackService`, `recommendationService`, `shelfService`, `collectionService`, `purchaseService`, `creditService`, `creditPurchaseService`, `subscriptionService`, `revenueCatService`, chapter/story backends
- [`packages/api/src/utils/storyVisibility.ts`](packages/api/src/utils/storyVisibility.ts), `storySeries.ts`
- RevenueCat webhook: [`apps/nextjs/src/app/api/webhooks/revenuecat/`](apps/nextjs/src/app/api/webhooks/revenuecat/)

**DB — drop tables (new migration)**

- `stories`, `playback_history`, story ratings/likes/collections, `user_free_stories`, credits/purchases, subscriptions (see [`packages/db/src/schemas/`](packages/db/src/schemas/))

**Validators — remove**

- [`packages/validators/src/addStoryValidator.ts`](packages/validators/src/addStoryValidator.ts), `chapteredStoryValidator.ts`

**Branding strings** — replace everywhere: Audio Príbehy, storyreader, `com.storyreader.app`, `admin@storyreader.com`, auth deep links, email from-domain.

---

### What will be reused

| Layer          | Keep                                                                                         | Notes                                                        |
| -------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Monorepo       | Turbo, pnpm workspace, [`tooling/*`](tooling)                                                | ESLint, Prettier, TS, Tailwind base                          |
| Auth           | [`packages/auth`](packages/auth) + login/forgot/verify pages                                 | Update trusted origins → `cokdekam.sk`, schemes → `cokdekam` |
| tRPC shell     | [`packages/api/src/trpc.ts`](packages/api/src/trpc.ts), `auth-router`, slimmed `user-router` | Add `event-router`                                           |
| DB client      | Drizzle workflow in [`packages/db`](packages/db)                                             | New `events-schema.ts` + relations                           |
| Web UI kit     | [`packages/ui`](packages/ui)                                                                 | shadcn primitives for Next.js                                |
| Image pipeline | UploadThing image uploader, [`images/reduce`](apps/nextjs/src/app/api/images/reduce)         | Event cover images only                                      |
| Expo infra     | tRPC client, auth, SafeArea, notifications shell, skeleton patterns                          | Strip player/RevenueCat from root layout                     |
| V0 prototype   | [`V0Design`](V0Design)                                                                       | **Source for UI** — port, do not symlink raw folder          |

---

### V0 → monorepo integration map

Port from `V0Design/` into **`apps/nextjs`** (consumer App Router). Merge missing shadcn components into [`packages/ui`](packages/ui) only when Next.js needs them and they are not already present.

| V0 route / component                                                    | Target in monorepo                                                                                                            |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `app/page.tsx` + `welcome-screen.tsx` + `home-screen.tsx`               | `apps/nextjs/src/app/page.tsx` + `src/features/discover/*`                                                                    |
| `app/hladat/page.tsx`                                                   | `apps/nextjs/src/app/hladat/page.tsx`                                                                                         |
| `app/event/[id]/page.tsx`                                               | `apps/nextjs/src/app/event/[id]/page.tsx`                                                                                     |
| `app/ulozene/page.tsx`                                                  | `apps/nextjs/src/app/ulozene/page.tsx`                                                                                        |
| `app/profil/page.tsx`                                                   | `apps/nextjs/src/app/profil/page.tsx`                                                                                         |
| `app/pridat/**`                                                         | `apps/nextjs/src/app/pridat/**`                                                                                               |
| `app/dashboard/page.tsx`                                                | `apps/nextjs/src/app/dashboard/page.tsx`                                                                                      |
| `components/bottom-nav.tsx`, `event-card.tsx`, `filter-sheet.tsx`, etc. | `apps/nextjs/src/components/events/*`                                                                                         |
| `app/globals.css` (coral OKLCH theme)                                   | `apps/nextjs/src/app/globals.css` + extend [`tooling/tailwind`](tooling/tailwind) with brand tokens                           |
| `lib/types.ts`, `lib/mock-data.ts`                                      | Shared: new [`packages/validators`](packages/validators) exports (Zod + inferred types) + seed/mock in API until DB populated |

**Expo mirror** (same routes, RN components):

| Web route               | Expo route                                     |
| ----------------------- | ---------------------------------------------- |
| `/` (onboarding + home) | `(tabs)/index.tsx` + modal/stack for welcome   |
| `/hladat`               | `(tabs)/hladat.tsx` (rename `discover`)        |
| `/event/[id]`           | `event/[id].tsx`                               |
| `/ulozene`              | `(tabs)/ulozene.tsx` (replace `my`)            |
| `/profil`               | `(tabs)/profil.tsx`                            |
| `/pridat`               | `pridat/index.tsx` + stack for uspech/promovat |
| `/dashboard`            | `dashboard/index.tsx`                          |

Bottom nav: 5 tabs matching [`V0Design/components/bottom-nav.tsx`](V0Design/components/bottom-nav.tsx).

**Intentional MVP gaps** (V0 placeholders → keep UI, wire later):

- Map view: list/map toggle with map placeholder (no native map SDK in v1)
- Payment for promotion plans: UI selection + DB `promotion_type`; Stripe/checkout later
- Organizer registration route `/organizator/registracia`: link to auth + `isOrganizer` flag on user
- Filter `dateRange` / `distance`: implement in shared filter util (V0 stores but does not filter)

---

## Ambiguous decisions (chosen approach)

1. **Package scope rename `@storyreader` → `@cokdekam`** — Do in Phase 2 cleanup (mechanical, avoids leaving audio brand in imports).
2. **RevenueCat / credits / subscriptions** — **Remove** for v1; event promotion is plan UI + DB fields, not IAP credits.
3. **Next.js admin** — Replace story CMS with **`/admin/events`** (moderation: approve/hide/feature) for platform admins; organizer-facing **`/dashboard`** stays consumer-side (from V0).
4. **Database** — **New event tables + migration dropping story tables**. Assumes dev/staging DB (no story data to preserve). If production story data exists, run audit before `db:push`.
5. **`V0Design/` folder** — Keep until port verified, then delete or move to `docs/archive` (not a workspace package).
6. **Saved events** — Single source of truth via tRPC + DB (`saved_events`), not fragmented `localStorage` like V0.

---

## Phase 2 — Cleanup

1. Rename workspace packages `@storyreader/*` → `@cokdekam/*` (all `package.json`, imports, tsconfig paths).
2. Delete audio player, story screens, story admin, story/purchase API, story validators.
3. Update Expo [`app.config.ts`](apps/expo/app.config.ts): name **Čo? Kde? Kam?**, slug `cokdekam`, scheme `cokdekam`, new bundle ID (e.g. `sk.cokdekam.app` — **requires your confirmation** for store listings).
4. Update auth origins, metadata, splash, legal page copy (Slovak stubs).
5. Prune [`apps/expo/src/app/_layout.tsx`](apps/expo/src/app/_layout.tsx): remove `PlayerProvider`, `MiniPlayer`, RevenueCat, story prefetch.

---

## Phase 3 — Shared domain (before UI wiring)

**New Drizzle schema** in `packages/db/src/schemas/events-schema.ts`:

- `events` — title, descriptions, category enum, datetime, venue, address, city, lat/lng optional, cover image URL/key, price fields, ticket URL, indoor/free flags, status (draft/published/hidden), promotion fields (`promotion_type`, `promoted_until`)
- `organizers` — linked to `userId`, name, logo, description, website
- `saved_events` — userId + eventId
- `user_preferences` — followed categories/cities, notification flags (JSON or columns)
- `event_analytics` (lightweight) — views/clicks/saves counters for organizer dashboard
- `event_promotions` — plan id, amount, status, dates (for future payments)

**Zod validators** in `packages/validators`: `eventCreateSchema`, `eventFilterSchema`, `promotionPlanSchema` — aligned with [`V0Design/lib/types.ts`](V0Design/lib/types.ts).

**tRPC `event-router`**: `list`, `getById`, `search`, `save`, `unsave`, `savedList`, `create`, `update`, `myEvents`, `related`, `recordView` (analytics). Admin procedures: `admin.list`, `admin.setStatus`, `admin.setPromotion`.

**Seed**: script or admin-only endpoint to insert Slovak mock events from V0 `mock-data.ts` for dev.

---

## Phase 4 — Web implementation

1. **Theme**: Port V0 OKLCH tokens from [`V0Design/app/globals.css`](V0Design/app/globals.css) into [`apps/nextjs/src/app/globals.css`](apps/nextjs/src/app/globals.css); add Inter (+ optional display font) in root layout.
2. **Layout**: Mobile-first `max-w-2xl` shell, `BottomNav`, `safe-bottom` utilities.
3. **Screens**: Implement all V0 routes under `apps/nextjs/src/app/` with feature folders (`discover`, `event`, `search`, `organizer`, `profile`).
4. **Data**: Replace mock imports with `api.event.*` tRPC hooks; keep mock fallback only in Storybook/dev if needed.
5. **Admin**: `/admin/events` list + detail using existing admin layout/sidebar pattern from [`apps/nextjs/src/app/admin/`](apps/nextjs/src/app/admin/).
6. **Metadata**: `cokdekam.sk`, title **Čo? Kde? Kam?**, Slovak `lang="sk"`, viewport like V0.

---

## Phase 5 — Expo implementation

1. **Design tokens**: Extend [`tooling/tailwind/native.ts`](tooling/tailwind/native.ts) with coral/navy/sky brand colors matching web CSS variables (NativeWind `theme` extension).
2. **Primitives**: RN equivalents — `EventCard`, `CategoryChips`, `FilterSheet` (bottom sheet via `@gorhom/bottom-sheet` or Modal), `FeaturedCarousel` (horizontal ScrollView), `SearchBar`, `BottomTabBar` (Expo Router tabs config).
3. **Navigation**: Restructure `(tabs)/_layout.tsx` to 5 tabs; stack routes for event detail, pridat flow, dashboard.
4. **Onboarding**: AsyncStorage `cokdekam-onboarded` (same key as V0) + welcome screens.
5. **tRPC**: Same queries as web; image URLs via existing CDN/UploadThing public URLs.

Do **not** share Tailwind class strings with web in a fragile cross-platform package; share **tokens + types + filter logic** only.

---

## Phase 6 — Final cleanup

- Remove dead imports, unused env vars (`REVENUECAT_*` from turbo globalEnv if unused).
- Update root [`README.md`](README.md) for Čo? Kde? Kam?.
- Run `pnpm typecheck`, `pnpm lint`, fix broken tests (admin story tests → event tests or remove).
- Delete or archive `V0Design/` after parity check.

---

## File change summary (expected)

| Action     | Examples                                                                                                                                                                                                                                                                                                         |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Create** | `packages/db/src/schemas/events-schema.ts`, `packages/api/src/router/event-router.ts`, `packages/api/src/services/eventService.ts`, `apps/nextjs/src/app/hladat`, `event`, `pridat`, `ulozene`, `profil`, `dashboard`, `apps/nextjs/src/components/events/*`, Expo `src/components/events/*`, shared filter util |
| **Update** | All `package.json` names, `app.config.ts`, auth config, `root.ts`, `schema.ts`, `globals.css`, Expo tabs/layout                                                                                                                                                                                                  |
| **Delete** | `apps/expo/src/player/**`, story admin, story routers/services/schemas, audio upload, RevenueCat webhook, story validators                                                                                                                                                                                       |

---

## Remaining TODOs after implementation

- Real map (Google/Mapbox) on web + `react-native-maps` on mobile
- Stripe (or local gateway) for promotion plan checkout
- Push notifications for saved categories/cities
- Organizer public profile `/organizator/[id]`
- E2E tests for critical flows
- Production DB migration strategy if story data exists
- App Store / Play Store new bundle IDs and listing assets

---

## Manual input needed from you

1. **Bundle ID / store**: New `sk.cokdekam.app` vs reuse `com.storyreader.app` (reuse complicates store transition).
2. **Production database**: Any live StoryReader data to migrate, or greenfield drop?
3. **Auth domain**: Confirm production URLs for Better Auth (`https://cokdekam.sk`, deep link `cokdekam://`).
4. **Admin emails**: Replace `admin@storyreader.com` with your operator addresses.
5. **UploadThing / email**: Confirm domains (`podpora@cokdekam.sk` or similar).
