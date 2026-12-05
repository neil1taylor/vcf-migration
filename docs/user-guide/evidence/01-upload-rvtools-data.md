# Evidence: Upload RVTools data

- Only `vInfo` required: `REQUIRED_SHEETS` in `src/utils/constants.ts`. Recommended list: `RECOMMENDED_SHEETS` in the same file.
- Storage needs `vDatastore` or `vDisk`; Network needs `vNetwork`; Clusters `vCluster`; Hosts `vHost`: `src/components/layout/SideNav.tsx` (`storageEnabled` and the next three).
- `.xlsx`, `.xls`, 50 MB, messages `Invalid file type...`, `File too large. Maximum size is 50MB...`, `Missing required sheets: ...`: `DropZone.tsx`, `excelParser.ts`, `constants.ts`.
- Dashboard opens after upload; a handover file asks to restore settings first: `src/pages/LandingPage.tsx`.
- Not re-checked: that RVTools 4.0 is a minimum (dropped from the page); the "Adds detail to the analysis" role of the other sheets.
