# Upload RVTools data to the VCF Migration Planning Tool

Upload an RVTools Excel export to the VCF Migration Planning Tool so that the tool can build the dashboard, assessments and plans from your VMware environment.

By the end of this task you will have:

- an RVTools export that holds at least the `vInfo` sheet;
- the file loaded in the tool, with the Dashboard open;
- the sidebar pages enabled for the sheets your export contains.

## Before you begin

- You use Chrome, Firefox, Edge or Safari.
- You have an RVTools export in `.xlsx` or `.xls` format, 50 MB or smaller. If you do not, [ask for one](#step-1-get-an-rvtools-export).
- The export is from RVTools, which reads a vCenter Server.

## Terms used on this page

- **Sheet:** one tab of the RVTools workbook. Each sheet holds one kind of data, such as `vInfo` for VMs.
- **`vInfo`:** the sheet that lists every VM and its configuration. It is the only sheet that the tool requires.
- **Handover file:** a workbook that bundles an RVTools export with analysis settings. [Export reports and hand over settings](09-export-reports-and-hand-over-settings.md) explains it.

## Step 1: Get an RVTools export

Ask your VMware administrator to run RVTools against each vCenter Server and to include all sheets. The tool needs only `vInfo`, and each extra sheet enables more pages. Table 1 shows which sheets enable which pages.

| Sheet | What it holds | Enables |
|---|---|---|
| `vInfo` | VM inventory and configuration | Required |
| `vCPU`, `vMemory` | CPU and memory allocation | Adds detail to the analysis |
| `vDisk`, `vDatastore` | Disks and datastores | Storage page (either sheet enables it) |
| `vNetwork` | Network adapters | Network page and Networks tab |
| `vCluster` | Cluster configuration | Clusters page |
| `vHost` | ESXi host inventory | Hosts page |
| `vPartition`, `vCD`, `vSnapshot`, `vTools`, `vRP`, `vHealth`, `vSource` | Guest partitions, CD drives, snapshots, VMware Tools, resource pools, health checks, vCenter information | Adds detail to the analysis |

Table 1. RVTools sheets that the tool reads.

The tool disables the **Storage**, **Network**, **Clusters** and **Hosts** sidebar entries when the sheets in the table that enable them are missing.

## Step 2: Upload the file

On the **Upload** page, drag the file onto the upload area, or click the area and select the file. The area accepts `.xlsx` and `.xls` files up to 50 MB.

The tool reads the file in the browser and opens the **Dashboard**. If the file is a handover file with bundled settings, the tool first asks whether to restore them. Choose to restore them or skip, and the Dashboard opens.

## Step 3: Fix an upload that fails

Use the message on the upload area to find the cause.

| Message or symptom | Cause | Fix |
|---|---|---|
| `Invalid file type. Expected .xlsx or .xls` | The file has another extension | Upload the Excel workbook that RVTools wrote |
| `File too large. Maximum size is 50MB` | The file is over 50 MB | Split the export into smaller files |
| `Missing required sheets: vInfo` | The workbook has no `vInfo` sheet | Run the export again with all sheets |
| A sidebar page is greyed out | The sheet that the page needs is not in the file | Add the sheet in Table 1 and upload again |

## Next steps

[Review VMware inventory in the VCF Migration Planning Tool](02-review-your-vmware-inventory.md) reads the Dashboard and the infrastructure pages.
