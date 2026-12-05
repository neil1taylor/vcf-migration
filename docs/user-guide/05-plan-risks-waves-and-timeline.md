# Plan risks, waves and a timeline in the VCF Migration Tool

Use the Migration Review page to assign each VM to a target, group VMs into waves, set the phase lengths of a Gantt timeline, and manage a risk table.

By the end of this task you will have:

- a platform and target for each VM;
- migration waves, grouped by complexity or by network;
- a timeline with a duration for each phase;
- a risk table with an owner-edited status and mitigation for each risk.

## Before you begin

- You assessed the targets. [Assess ROKS and VSI readiness in the VCF Migration Tool](04-assess-roks-and-vsi-readiness.md) does this.

## Terms used on this page

- **Wave:** a group of VMs that migrate in one phase.
- **Complexity score:** a number for each VM from the **Complexity** tab. A higher score means a harder migration.
- **Pilot:** the first wave, which proves the process on simple VMs.
- **Gantt chart:** a bar chart with one bar for each phase along a time axis.
- **RAG status:** red, amber or green, as in a traffic light.

## Step 1: Open Migration Review

Open **Migration Assessment** and click **Migration Review**. The page has four tabs: **Platform Selection**, **VM Assignments**, **Migration Planning** and **Risk Assessment**. The metric tiles over the tabs count the VMs assigned to ROKS, VSI and PowerVS, the overrides and the total VMs. Use the first two tabs to review the platform that the tool suggests for the whole environment and the target for each VM, and to override either.

## Step 2: Group VMs into waves

Open the **Migration Planning** tab. A switch selects **Complexity-Based** or **Network-Based** waves. Complexity-based waves put each VM into one of five waves.

| Wave | Which VMs |
|---|---|
| Wave 1: Pilot | Complexity score 15 or lower and a fully supported operating system |
| Wave 2: Quick Wins | Score 30 or lower |
| Wave 3: Standard | Score 55 or lower |
| Wave 4: Complex | Score over 55 |
| Wave 5: Remediation | VMs that have blockers |

Table 1. Complexity-based waves.

Click a wave to list its VMs, their complexity score and their blockers. Network-based waves group VMs by network.

## Step 3: Set the timeline

The same tab shows a phase table and a Gantt chart. The phases are Preparation (2 weeks), Pilot Wave, one phase for each production wave, Validation (1 week) and Buffer (1 week).

The tool estimates the length of each wave from the data volume. It assumes 500 GB moves each day, allows at least 0.25 day for each VM, takes the larger of the two results and rounds up to whole 5-day weeks. The minimum is 1 week.

1. Change a phase length with the number input in the phase table. The minimum is 1 week.
2. Pick a start date. The tile **Est. End Date** shows the projected end.
3. Click **Reset to Defaults** to restore the estimated lengths.

The tiles show total duration in weeks, the number of waves and the number of phases.

## Step 4: Manage risks

Open the **Risk Assessment** tab. The table has one row for each risk, with the columns Category, Risk Description, Impact Area, Status, Mitigation Plan and Evidence / Detail. Rows come from three sources:

- risks that the tool detects from your data, such as pre-flight blockers, complexity, cost comparison, operating system compatibility, scale and VMware licences;
- 20 default risks in the categories Financial, Business / Org, Skills / Knowledge, Ops & Tooling, Backup & DR and Technical;
- risks that you add with **Add Risk**.

Every cell is editable. Status is Red, Amber or Green, and badges at the top of the table count each colour. The category filter in the toolbar shows one category. The trash icon deletes a row. **Reset All** clears every edit, restores deleted rows and removes rows that you added. The tool saves edits in your browser's local storage.

## Next steps

[Design the IBM Cloud VPC network in the VCF Migration Tool](06-design-the-vpc-network.md) maps port groups to subnets.
