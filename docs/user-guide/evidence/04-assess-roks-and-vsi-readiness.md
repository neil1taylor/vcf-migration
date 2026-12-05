# Evidence: Assess ROKS and VSI readiness

- Check list, severities and modes: `CHECK_DEFINITIONS` in `src/services/preflightChecks.ts`. Snapshot age 30 days: `SNAPSHOT_BLOCKER_AGE_DAYS`. VSI limits 10 GB, 250 GB, 12 disks, 1 TB, 512 GB, 2 TB: same file. Checks run on powered-on non-template VMs: line 645.
- Tabs: `ROKSMigrationPage.tsx` lines 384 to 390, `VSIMigrationPage.tsx` lines 266 to 272.
- Storage method labels and ODF settings: `src/components/sizing/SizingStorageSection.tsx`. VSI sizing columns and Custom Profiles button: `VSISizingPanel.tsx`. Profile families: `ProfileSelector.tsx` (bx2, cx2, mx2).
- Not re-checked: `bx2d`, `cx2d`, `mx2d` family names (appear in `ROKSMigrationPage.tsx`, `InfoPage.tsx`); OS status colours; the MTV Workflow tab's content.
- **Contradictions with the old guide:** shared disks are a blocker in code (the guide said warning); it listed "OS Compatibility" and "Memory Limits" as VSI checks but the code names them "VPC OS Supported" and memory 512 GB and 1 TB; the ROKS checks "independent disk mode", "CBT", "RFC 1123", hot plug and hostname were missing from the guide; the 15 percent infrastructure reservation it described was not found as a user setting and was dropped.
