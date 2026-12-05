# GharKhata — Daily Household Helper & Bill Tracker (PWA)

**GharKhata** helps Indian households track daily helpers and recurring services (**Doodhwala, Maid/Didi, Cook, Tiffin, Newspaper, Dhobi, Gas Cylinder, RO/AC/Geyser**) with live family sync, Hinglish voice entry, offline IndexedDB check-ins, and paise-safe month-end billing.

---

## Key Capabilities

- **Today Screen (`Aaj ka Khata`)**:
  - Sorted by arrival time, **Pending** cards first and **Done** collapsed below.
  - One-tap **Aaya / Nahi aaya**, swipe right (`Aaya`) / swipe left (`Nahi aaya`), inline `+/- 0.5` quantity stepper, light haptic feedback, and 5-second Undo toast.
  - Last 7-day horizontal backfill strip with red dots for missed days, 20-day streak `"Sab din aaya?"` bulk helper, and `"Aaj ka hisaab complete 🎉"` state.
  - **Offline Mode**: Check-ins queue in IndexedDB (`src/lib/offline-db.ts`) and auto-sync when reconnected (`Syncing…` status badge).
- **Billing Accuracy & Sharing**:
  - Paise-safe integer math (`src/lib/billing.ts`) supporting `per_day`, `per_unit`, `monthly_fixed` (allowed leaves, mid-month starts, mid-month pauses), `per_visit`, and **rate history** (`service_rate_history`).
  - **Day-by-Day Bill Breakdown** bottom sheet + **Dispute / Correct** flow with audit trail (`attendance_audit_logs`).
  - Advances larger than the bill carry forward credit automatically; partial payments supported.
  - Hinglish WhatsApp bill share (`wa.me`), `upi://pay` deep link, downloadable branded PNG receipt with **scannable UPI QR code**, and Print/PDF.
- **Insights, Reminders & Family**:
  - Lazy-loaded Recharts donut & 4-month trend charts, `"Sabse zyada kharcha"`, `"Sabse zyada chhutti"`, helper reliability score (%), predicted month-end total, and Hinglish spend tip.
  - Gas refill average-gap estimator, RO/AC/Geyser/Custom reminders, daily PWA notifications with Quiet Hours, and month-end payment alert.
  - Shared grocery list with quick suggestions, family invite code + WhatsApp link, owner/member roles, live activity log, and CSV/JSON export.
- **Launch Polish**:
  - Centralized design tokens (`src/lib/tokens.ts`), tuned dark mode, custom SVG empty-state illustrations, skeleton loaders, Framer Motion transitions (`prefers-reduced-motion` aware), SEO landing page with phone mockup, Pricing (`Free` / `Pro ₹49/mo` via Razorpay), Privacy & Terms pages.

---

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (plus optional `SUPABASE_SERVICE_ROLE_KEY` for seeding and `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` for live Pro payments).
   > Without `.env.local`, GharKhata runs in **Local Demo Mode** (`localStorage` + `BroadcastChannel` + IndexedDB offline queue) so every flow works immediately.

3. **Run Supabase SQL Migrations (in order)**:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_billing_fields.sql`
   - `supabase/migrations/003_part4_features.sql`
   - `supabase/migrations/004_security_and_billing_v2.sql`
   - `supabase/migrations/005_advanced_features.sql`

---

## Feature Flags Guide

All 9 advanced modules are toggled in `src/lib/feature-flags.ts` (overridable via `NEXT_PUBLIC_FF_*` env vars or runtime toggles in `/trust`):
- `NEXT_PUBLIC_FF_GHAR_AI`: Floating Ghar AI chat + voice assistant (`/api/ai/chat`)
- `NEXT_PUBLIC_FF_SNAP_TO_LOG`: Camera/gallery receipt & diary OCR (`/api/ai/snap`)
- `NEXT_PUBLIC_FF_WHATSAPP_BOT`: Two-way WhatsApp Cloud API webhook + mock simulator
- `NEXT_PUBLIC_FF_SMART_PREDICTIONS`: Month-end ring, anomaly alerts, festival habits & sparklines
- `NEXT_PUBLIC_FF_GAMIFIED_FAMILY`: Ghar Captain leaderboard, milestones, report card & Simple Helper Mode
- `NEXT_PUBLIC_FF_MONEY_TOOLS`: Pay All Pending, payslips, advance recovery, budgets & yearly summary (`/money`)
- `NEXT_PUBLIC_FF_SOCIETY_MODE`: Society / PG / Hostel mode (`/society`)
- `NEXT_PUBLIC_FF_PWA_SUPERPOWERS`: Home shortcuts, notification action buttons, App Lock PIN/WebAuthn
- `NEXT_PUBLIC_FF_TRUST_CONTROL`: 24h audit undo, 30-day recycle bin & granular family permissions (`/trust`)

---

## WhatsApp Business Cloud API Webhook Setup

1. Configure `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_VERIFY_TOKEN`, and `WHATSAPP_APP_SECRET` in `.env.local`.
2. Point Meta App Dashboard → WhatsApp → Configuration Webhook URL to `https://your-domain/api/whatsapp/webhook` with verify token matching `WHATSAPP_VERIFY_TOKEN`.
3. Subscribe to `messages` events. Without Meta credentials, GharKhata runs a full local mock simulator from **Settings → WhatsApp Bot**.

4. **Seed sample data (optional)**:
   ```bash
   npm run seed
   ```

5. **Run unit tests, E2E tests, & dev server**:
   ```bash
   npm test
   npm run dev
   npm run test:e2e
   ```

---

## Deployment Guide (Vercel + Supabase)

1. **Supabase**:
   - Create a project at [supabase.com](https://supabase.com).
   - Enable **Phone** (Twilio/MessageBird) and **Google** providers under **Authentication → Providers**.
   - Add `https://your-app.vercel.app/auth/callback` under **Authentication → URL Configuration → Redirect URLs**.
   - Run all 4 SQL files in `supabase/migrations/` in the Supabase SQL Editor.
2. **Vercel**:
   - Import the repo in [vercel.com](https://vercel.com) and set environment variables from `.env.example`.
   - Deploy (`next build`). HTTPS is enabled automatically for PWA Service Worker & Push Notifications.

---

## QA Checklist

- [x] `npm test` (Vitest): Paise-safe billing, leap-year Feb, non-leap Feb, mid-month start & pause, rate history, over-advance credit, zero attendance, gas estimator, RLS/security & rate-limiter checks, Household Hub PIN scrypt/lockout/RBAC/cycle-close checks.
- [x] `npx tsc --noEmit` & `npm run lint`: Zero TypeScript or ESLint errors.
- [x] `npm run build`: Production bundle compiled cleanly (`/` + Household Hub `/members`, `/hub`, `/notifications`, `/search`, SEO `/calculators/*`, `/admin`, API routes).

---

## Household Hub Architecture & Setup Guide

### 1. Google OAuth Configuration (Supabase Auth)
1. Open [Google Cloud Console](https://console.cloud.google.com/) -> **APIs & Services -> Credentials -> Create OAuth 2.0 Client ID (Web application)**.
2. Set Authorized Redirect URI to `https://<your-project-ref>.supabase.co/auth/v1/callback` (and `http://localhost:3000/auth/callback` for local dev).
3. Copy Client ID & Secret into Supabase Dashboard -> **Authentication -> Providers -> Google**, and also store in `.env.local` (`SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_ID`, `SUPABASE_AUTH_EXTERNAL_GOOGLE_SECRET`).
4. Add `https://your-app.vercel.app/auth/callback` under Supabase **Authentication -> URL Configuration -> Redirect URLs**.

### 2. New Tables & Migrations (`001`–`007`)
Run all migrations in `supabase/migrations/` in order, including `006_growth_monetization.sql` and `007_household_hub.sql`:
- **Profiles, Devices & PINs**: `user_profiles`, `user_sessions`, `user_pins` (service-only RLS; scrypt hash + salt + `PIN_SERVER_PEPPER`), `pin_audit_logs`
- **Multi-House & RBAC**: `houses`, `house_roles`, `house_members`, `house_invites`
- **Messaging & Safety**: `channels`, `channel_members`, `messages`, `message_reads`, `reactions`, `polls`, `poll_votes`, `blocks`, `reports`
- **Tasks**: `tasks`, `task_assignees`, `task_subtasks`, `task_comments`, `task_recurrence`, `task_completions`
- **Notifications**: `scheduled_notifications`, `notification_deliveries`, `push_subscriptions`, `notification_preferences`
- **Billing Cycles**: `billing_cycles` (atomic transaction via `close_house_billing_cycle(...)`, 30-min undo window)

### 3. Cron & Push Setup
- Generate VAPID keys (`npx web-push generate-vapid-keys`) and set `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`.
- Configure Vercel Cron or Supabase `pg_cron` every minute to `POST /api/cron/notifications` with `Authorization: Bearer $CRON_SECRET`.
- Create private Supabase Storage bucket `gharkhata-media` (10MB file limit, signed URLs).

### 4. RBAC Permissions Reference (`src/lib/rbac.ts`)
| Role | Attendance | Edit Rates | Services | Money/Bills | Cycle Close | Manage Members | Announcements | Assign Tasks | Groups | Delete |
|---|---|---|---|---|---|---|---|---|---|---|
| Owner | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Manager | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ (not Owner) | ✓ | ✓ | ✓ | — |
| Member | ✓ | — | — | ✓ | — | — | — | ✓ | ✓ | — |
| Viewer | — | — | — | — | — | — | — | — | — | — |

### 5. Household Hub Feature Flags
All flags default to `true` unless explicitly set to `"false"`: `NEXT_PUBLIC_FF_HUB_ACCOUNT`, `NEXT_PUBLIC_FF_HUB_PIN_LOCK`, `NEXT_PUBLIC_FF_HUB_MULTI_HOUSE`, `NEXT_PUBLIC_FF_HUB_MEMBERS`, `NEXT_PUBLIC_FF_HUB_MESSAGING`, `NEXT_PUBLIC_FF_HUB_TASKS`, `NEXT_PUBLIC_FF_HUB_NOTIFICATIONS`, `NEXT_PUBLIC_FF_HUB_CYCLE_CLOSE`, `NEXT_PUBLIC_FF_HUB_HOME_INTEGRATION`.

## Native Android & iOS Mobile App (Capacitor)

GharKhata includes pre-configured **Capacitor** native projects in `android/` and `ios/` (`in.gharkhata.app`) with native haptic feedback (`@capacitor/haptics`), dynamic Light/Dark status-bar theming (`@capacitor/status-bar`), splash screen (`@capacitor/splash-screen`), and Android hardware back navigation (`@capacitor/app`).

### 1. Run with Local Next.js Server (Android Emulator / Device)
```powershell
# Terminal 1: Start Next.js
npm run dev

# Terminal 2: Point Capacitor shell to Android Emulator localhost alias (or your LAN IP) & sync
$env:CAPACITOR_SERVER_URL="http://10.0.2.2:3000"
npm run mobile:sync
npm run mobile:android
```
Without setting `CAPACITOR_SERVER_URL`, the bundled `mobile-shell/index.html` lets you enter any live Next.js URL (`https://your-app.vercel.app` or `http://10.0.2.2:3000`) right inside the app without rebuilding.

### 2. Build an Android APK (Requires JDK 17 + Android SDK / Android Studio)
```powershell
$env:CAPACITOR_SERVER_URL="https://your-production-domain.vercel.app"
npm run mobile:sync
cd android
.\gradlew.bat assembleDebug
```
The debug APK is generated at `android/app/build/outputs/apk/debug/app-debug.apk`. For Play Store release builds, run `.\gradlew.bat bundleRelease` with a signing keystore configured in Android Studio (`npm run mobile:android`).

### 3. Build for iOS (macOS + Xcode)
```bash
CAPACITOR_SERVER_URL=https://your-production-domain.vercel.app npm run mobile:sync
npm run mobile:ios
```
Select your team signing profile in Xcode (`ios/App/App.xcworkspace`) and run on Simulator or physical iPhone. Camera & Speech/Microphone descriptions for **Snap-to-Log** and **Ghar AI Voice** are already configured in `ios/App/App/Info.plist`.
