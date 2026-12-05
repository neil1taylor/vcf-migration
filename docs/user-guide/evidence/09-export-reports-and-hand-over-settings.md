# Evidence: Export reports and hand over settings

- Cards and sections: `src/pages/ExportPage.tsx` (Reports: PDF, Excel, Word, PowerPoint; Migration Exports: VSI BOM, ROKS BOM, Pre-Flight, Wave Planning, MTV YAML, RackWare CSV; Data & Settings: Handover, Import Settings, Diagnostics). BOM, pre-flight, waves and handover files are written with `.xlsx` (lines 355 to 402); diagnostics `.json` (line 457).
- Top bar icons: `TopNav.tsx`. Import window text and reload: `SettingsPage.tsx` lines 710 to 745. Handover prompt on upload: `LandingPage.tsx`.
- **Contradictions with the old guide:** it listed Excel, Text, JSON and CSV BOM formats from an "Export BOM" menu and said exports appear on any migration page. The Export page has only `.xlsx` BOM buttons. Only the ROKS page has its own MTV export. It omitted PowerPoint, Pre-Flight, Wave Planning and Diagnostics exports. The `bomGenerator` service may support more formats; no UI uses them.
- Not re-checked: the exact PDF section list beyond the checkboxes; the RackWare modal.
