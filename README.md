# Smart Expense Tracker (India-focused)

Premium mobile-first expense tracking SaaS built with Expo Router, Zustand, NativeWind, Reanimated, Express, Prisma, PostgreSQL, JWT auth, and Razorpay billing.

## What is included

- Expo Router app with the required `app/` route files
- Premium fintech UI with gradients, glass cards, animated FAB, swipe actions, and bottom-sheet add expense flow
- Zustand stores for user, transactions, groups, and UI state
- India-focused SMS parsing helpers for amount extraction, UPI detection, and auto-categorization
- Express backend with Prisma schema, JWT auth, rate limiting, Zod validation, and Razorpay mobile checkout verification
- SaaS monetization logic for Free, Premium, and Business plan restrictions

## Run locally

```bash
npm install
npm run start
```

```bash
cd backend
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

## Configuration

- Mobile env: `E:\\CODING1\\Trafin\\.env.example`
- Backend env: `E:\\CODING1\\Trafin\\backend\\.env.example`

## Release notes

- Android SMS inbox access in Expo requires a production Android build or Expo prebuild plus a native SMS bridge. The permission-facing flow and parsing logic are included so the native adapter can slot in cleanly.
- Replace placeholder Razorpay keys and app assets before release.
