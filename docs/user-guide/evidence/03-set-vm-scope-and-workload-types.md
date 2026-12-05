# Evidence: Set VM scope and workload types

- Discovery tabs Infrastructure, Workload, Networks: `DiscoveryPage.tsx` lines 339 to 341.
- Row menu items (View Details, Exclude/Include from Migration, Edit Workload Type, Add/Edit Notes, Clear All Overrides), toolbar actions (Exclude from Migration, Include in Migration, Change Workload Type, Add Notes), Export Overrides, Import Overrides, Clear All, Apply Anyway, Clear Overrides, status tags: `src/components/discovery/DiscoveryVMTable.tsx`.
- Import is a JSON paste window titled Import VM Overrides: `DiscoveryVMModals.tsx`.
- Auto-exclusion rules (template, not powered on, VMware infrastructure names, network edge appliances): `autoExclusionRules` in `src/data/workloadPatterns.json`. Category list: `categories` in the same file (17 entries).
- **Contradictions with the old guide:** it said VM management is a VMs tab under Workload Discovery. In the code the VM table is part of the Workload tab (`VMManagementTab` is merged into `DiscoveryVMTable`). It said import selects a file and offers merge or replace. The code has a paste window with no merge option. It said a "Custom" tab holds custom workloads; not found, dropped. It said bulk actions were Exclude Selected and Include Selected; the labels are as on the page.
