# Evidence: index page and these files

- Flow, boundary (the browser reads the file; the tool plans and creates nothing in IBM Cloud): `SideNav.tsx` workflow comments (Review, Prepare, Migrate, Export) and `excelParser.ts`. ROKS with OpenShift Virtualization and VSI targets: `ROKSMigrationPage.tsx`, `VSIMigrationPage.tsx`.
- The in-app page `/user-guide` is hardcoded in `UserGuidePage.tsx` and has a shorter on-screen version.

# Evidence for the user guide pages

Each page has a file here with the same name. Facts come from the app's code at the current commit of this branch, not from the earlier `docs/USER_GUIDE.md`. "Old guide" means that earlier file, whose text is the only source for a statement marked "not re-checked". The in-app page `src/pages/UserGuidePage.tsx` is hardcoded JSX, not loaded from these files.
