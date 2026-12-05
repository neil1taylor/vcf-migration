# Export reports and hand over settings in VCF Migration Tool

Export Word, Excel, PDF and PowerPoint reports, bills of materials, MTV YAML and RackWare CSV, and a handover file that carries your settings to a colleague.

By the end of this task you will have:

- the report formats you need, downloaded;
- bills of materials, a pre-flight report and a wave plan as Excel files;
- MTV YAML and RackWare CSV import files;
- a handover file that a colleague can load.

## Before you begin

- You uploaded an RVTools export. [Upload RVTools data to the VCF Migration Planning Tool](01-upload-rvtools-data.md) does this.
- To export a bill of materials, you completed the cost estimate for that target. [Estimate IBM Cloud costs in the VCF Migration Planning Tool](07-estimate-ibm-cloud-costs.md) does this.

## Terms used on this page

- **MTV YAML:** configuration files for the Migration Toolkit for Virtualization operator on OpenShift.
- **RackWare RMM:** RackWare Management Module, a migration product. The CSV lists VMs in the format that RackWare imports.
- **Handover file:** your uploaded RVTools workbook bundled with your analysis settings.

## Step 1: Open Export & Reports

Click **Export & Reports** in the sidebar. The page has three sections: **Reports**, **Migration Exports** and **Data & Settings**. Each card has a **Filename** field.

## Step 2: Export reports

| Card | Result |
|---|---|
| PDF Report | A PDF. Tick the sections to include: Dashboard Overview, Compute, Storage, Network, Clusters, Hosts, Resource Pools |
| Excel Workbook | A multi-sheet `.xlsx` workbook |
| Word Document | The full assessment with sizing, costs, risks and recommendations. A switch adds detailed appendices |
| PowerPoint Deck | A PowerPoint presentation |

The icons in the top bar export Excel, PDF and Word with one click.

## Step 3: Export migration files

| Card | Result |
|---|---|
| VSI Bill of Materials | An `.xlsx` bill of materials with VSI profiles, storage volumes and the cost breakdown. Enabled after the VSI cost estimate |
| ROKS Bill of Materials | An `.xlsx` bill of materials for ROKS |
| Pre-Flight Report | An `.xlsx` with VM-by-VM check results. A **ROKS** or **VSI** switch selects the target |
| Wave Planning Excel | An `.xlsx` with the wave assignments |
| MTV YAML Bundle | MTV configuration files. **Export MTV YAML** is also on the ROKS page |
| RackWare CSV | A CSV of VMs for RackWare RMM |

## Step 4: Hand over your work

1. On **Export & Reports**, under **Data & Settings**, click **Export Handover File**. The top bar has the same function in its share icon. The button is disabled until a file is loaded.
2. Send the downloaded `.xlsx` file to your colleague.
3. Your colleague uploads it on the Upload page. The tool asks whether to restore the bundled settings.

The file carries VM overrides, platform selection, target assignments, risk assessments, timeline settings, subnet overrides and more.

## Step 5: Import settings onto new data

Use this to apply old settings to a new RVTools export.

1. Upload the new RVTools file.
2. Click **Import Settings** on the **Settings** or **Export & Reports** page, or use the import icon in the top bar.
3. Select a handover file.
4. Read the window. It shows the source file, the export date and the list of settings. Click **Import Settings**.

The page reloads with the settings restored. The import overwrites your current settings.

The **Diagnostics** card downloads a JSON bundle of logs, environment information and an anonymized state snapshot for troubleshooting.

## Next steps

[Look up terms, privacy and help for the VCF Migration Tool](10-look-up-terms-privacy-and-help.md) holds the glossary and the privacy statement.
