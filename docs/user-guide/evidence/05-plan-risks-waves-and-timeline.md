# Evidence: Plan risks, waves and timeline

- Migration Review tabs and tiles: `MigrationComparisonPage.tsx` lines 175 to 197.
- Wave rules (15, 30, 55, blockers): `createComplexityWaves` in `src/services/migration/wavePlanning.ts`. Network-Based and Complexity-Based switch: `WavePlanningPanel.tsx` line 147.
- Timeline: `MIGRATION_THROUGHPUT_GB_PER_DAY` 500, `MIN_DAYS_PER_VM` 0.25, 5 working days: `timelineEstimation.ts`. Phase defaults 2, 2, 2, 1, 1 weeks: `PHASE_DEFAULTS` in `src/types/timeline.ts`. Reset to Defaults: `MigrationComparisonPage.tsx` line 252.
- Risk columns, categories, Add Risk, Reset All: `RiskTable.tsx`, `riskAssessment.ts` types. 20 default risks: `src/data/curatedMigrationRisks.json`.
- **Contradictions with the old guide:** it put the timeline in Assess > Migration Timeline in the sidebar; no such entry exists and the timeline is on the Migration Planning tab. Its phase table said production waves take 0.5 day per VM; the code allows 0.25 day. It said 13 curated risks; the file has 20.
- Not re-checked: the list of auto-detected risk sources.
- Not re-checked: that the Platform Selection and VM Assignments tabs let you override the suggestion (tab names from code).
