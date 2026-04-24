# SnapJob Demo Checklist

Track end-to-end working features here. Updated daily per PRD §15.2.

## Day 1 — Monorepo + Boot
- [ ] All 4 apps boot via `pnpm dev`
- [ ] Docker compose brings Postgres + Redis
- [ ] Shared packages wired and importable
- [ ] Health endpoint `/health` returns OK
- [ ] Swagger UI loads at `/api/docs`

## Day 2 — Database
- [ ] Full Prisma schema applied
- [ ] Seed script creates test data
- [ ] Prisma Studio works

## Day 3 — Auth (Firebase)
- [ ] Google sign-in works on seeker-web
- [ ] Email/password works on recruiter-web
- [ ] FirebaseAuthGuard protects API endpoints

## Day 4 — Auth (AuthEngine)
- [ ] Session creation proxied to AuthEngine
- [ ] Cross-app SSO recognition works
- [ ] Session eviction UI works

## Day 5 — Seeker Profile
- [ ] Onboarding wizard completes
- [ ] CV upload works
- [ ] Skills can be added/removed

## Day 6 — Recruiter + Jobs
- [ ] Company profile created
- [ ] Job creation with validation
- [ ] Job listing with filters

## Day 7 — AI Job Verifier
- [ ] Job publish triggers AI verification
- [ ] Verdict appears within ~15s
- [ ] Inline feedback for CHANGES_REQUESTED

## Day 8 — Applications + AI Matching
- [ ] Apply flow with Free Tier cap
- [ ] AI match score generated
- [ ] Application tracker works

## Day 9 — Privacy Gateway
- [ ] Recruiter sees only anonymized data
- [ ] Company names replaced with tiers
- [ ] Privacy interceptor logs access

## Day 10 — Reveal Flow
- [ ] Request → consent → approve/decline
- [ ] Credits deducted/refunded correctly
- [ ] Email notifications sent

## Day 11 — Messaging
- [ ] Post-reveal messaging works
- [ ] Notification center shows updates

## Day 12 — Admin Panel
- [ ] Admin dashboard with KPIs
- [ ] Moderation queue functional
- [ ] Audit log viewer works

## Day 13 — Deploy
- [ ] All apps deployed and accessible
- [ ] End-to-end smoke test passes

## Day 14 — Demo Ready
- [ ] 10-point demo criteria passes (twice)
- [ ] 15-min walkthrough rehearsed
