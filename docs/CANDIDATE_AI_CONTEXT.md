# Candidate Area — Project & AI Context

Purpose

- Provide a concise reference for the candidate area implementation and the decisions made during this work, to prepare for adding recruiter screens.

What was implemented

- Candidate tabs (bottom navigation): Home, Jobs, Assessment, Profile.
  - File: [app/(candidate)/(tabs)/\_layout.tsx](<app/(candidate)/(tabs)/_layout.tsx#L1>)
- Candidate Home
  - Dashboard with metrics, Continue Assessment, Recommended Jobs, Recent Applications.
  - Actions wired:
    - Continue → [app/(candidate)/assessment/start.tsx](<app/(candidate)/assessment/start.tsx#L1>)
    - Recommended job card → [app/(candidate)/job/[id].tsx](<app/(candidate)/job/[id].tsx#L1>)
    - Recent application card → [app/(candidate)/applications/[id].tsx](<app/(candidate)/applications/[id].tsx#L1>)
    - Avatar → Profile tab ([app/(candidate)/(tabs)/profile.tsx](<app/(candidate)/(tabs)/profile.tsx#L1>))
  - File: [app/(candidate)/(tabs)/index.tsx](<app/(candidate)/(tabs)/index.tsx#L1>)

- Jobs
  - Jobs tab lists recommended/all jobs. Job detail screen shows details and has an Apply action (mock).
  - Files: [app/(candidate)/(tabs)/jobs.tsx](<app/(candidate)/(tabs)/jobs.tsx#L1>), [app/(candidate)/job/[id].tsx](<app/(candidate)/job/[id].tsx#L1>)

- Applications
  - Applications list and detail screens. Withdraw action (mock).
  - Files: [app/(candidate)/applications/index.tsx](<app/(candidate)/applications/index.tsx#L1>), [app/(candidate)/applications/[id].tsx](<app/(candidate)/applications/[id].tsx#L1>)

- Assessment
  - Basic assessment start and result screens (mock flow). Actions navigate Start → Result → Home.
  - Files: [app/(candidate)/assessment/start.tsx](<app/(candidate)/assessment/start.tsx#L1>), [app/(candidate)/assessment/result.tsx](<app/(candidate)/assessment/result.tsx#L1>)

- Profile
  - Profile tab with metrics, resume section, Upload CV button, Edit Profile, Settings link.
  - File: [app/(candidate)/(tabs)/profile.tsx](<app/(candidate)/(tabs)/profile.tsx#L1>) and [app/(candidate)/profile/edit.tsx](<app/(candidate)/profile/edit.tsx#L1>)

- CV Upload & Analysis
  - CV upload screen using runtime dynamic import of `expo-document-picker` (mock upload). Added ambient type to avoid tsc missing-module error.
  - CV analysis screen (placeholder) with Back header.
  - Files: [app/(candidate)/cv/upload.tsx](<app/(candidate)/cv/upload.tsx#L1>), [app/(candidate)/cv/analysis.tsx](<app/(candidate)/cv/analysis.tsx#L1>), [types/expo-document-picker.d.ts](types/expo-document-picker.d.ts#L1)

Navigation conventions

- Bottom tab screens: no Back button (managed by Tabs layout).
- All other candidate screens (non-tab) include an explicit header with a Back button calling `router.back()`.
- Routes use file-based `expo-router` paths (e.g., `/job/:id`, `/applications/:id`, `/profile/edit`).

Mock data and components

- `mocks/candidate-home.ts` provides `user`, `metrics`, `nextAction`, `recommendedJobs`, `recentApplications` used across the candidate area.
- Reusable UI: `components/candidate-home/JobCard.tsx`, `ApplicationCard.tsx`, `MetricCard.tsx`.

TypeScript and build notes

- I added `types/expo-document-picker.d.ts` to silence the missing-module error for dynamic imports.
- Running `npx tsc --noEmit` still reports unrelated errors in the `app-example/` sample files. These are not part of the candidate area and can be:
  - fixed by adding the missing sample components/hooks to `app-example/`, or
  - excluded from TypeScript via `tsconfig.json` adjustments (recommended if samples are not used).

Next steps to prepare recruiter area

- Reuse patterns and components from candidate screens:
  - Tab layout and tab icons: mirror `candidateTabs` in `recruiterTabs` (see [constants/tabs.ts](constants/tabs.ts#L1)).
  - Header/back behavior: non-tab recruiter screens should follow the same Back-header pattern.
  - Reuse `JobCard` and `MetricCard` components where applicable.
- Recruiter screens to implement (suggested order):
  1. Recruiter Home (dashboard with metrics)
  2. Jobs management (list/create/edit job forms)
  3. Candidates list and candidate detail (profile + applications)
  4. Analytics and comparisons
  5. Settings and company profile

Operational checklist for the handoff

- Decide how jobs/applications will be persisted (API endpoints).
- Provide backend API specs for upload endpoints if you want real CV upload.
- Decide whether to keep `app-example/` in TypeScript compilation or exclude it.

If you want, I can:

- Implement the recruiter tab layout and scaffold the recruiter screens next.
- Integrate a real CV upload endpoint if you provide the API details.
- Clean the TypeScript build by stubbing or excluding `app-example/` files.

---

Generated: Aug 25, 2026
