# Set VM scope and workload types in the VCF Migration Tool

Use the Discovery page in the VCF Migration Planning Tool to classify VMs by workload, exclude VMs you will not migrate, add notes and save the choices.

By the end of this task you will have:

- reviewed the workload type that the tool detected for each VM;
- excluded or included VMs, one at a time or in bulk;
- changed workload types and added planning notes;
- exported your choices to a file that you can import again.

## Before you begin

- You uploaded an RVTools export. [Upload RVTools data to the VCF Migration Planning Tool](01-upload-rvtools-data.md) does this.

## Terms used on this page

- **Workload type:** the kind of application a VM runs, such as a database or a web server. The tool detects it from the VM name and configuration, and you can change it.
- **Scope:** the set of VMs that the assessments, plans, costs and exports include.
- **Auto-excluded:** a VM that a built-in rule removed from scope. The rules match templates, powered-off VMs, VMware infrastructure VMs (for example vCenter, NSX and vCLS VMs) and network edge appliances.
- **Override:** a choice that you made for a VM: an exclusion, an inclusion, a workload type or a note.
- **Environment mismatch:** the tool found saved overrides that came from a different RVTools file.

## Step 1: Open the Workload tab

Click **Discovery** in the sidebar and open the **Workload** tab. The tab shows the VM counts and a tile for each workload category. Click a tile to filter the VM table to that category. The tool detects categories such as databases, middleware, enterprise applications, backup, security, monitoring, virtualization, containers, messaging, storage, network, cloud, devops, identity, jump servers, DNS and extreme scale.

The **Infrastructure** tab holds the source data center selector, the IBM Cloud multizone region (MZR) selector and an environment summary. The **Networks** tab maps port groups and subnets from the network data.

## Step 2: Read the migration status

Each row has a **Migration Status** tag.

| Tag | Meaning |
|---|---|
| Included | The VM is in scope |
| Excluded | You excluded the VM |
| Auto-Excluded | A rule excluded the VM. One tag per matching rule explains why |
| Included and Override | You included a VM that a rule had excluded |

Use the status filter on the table toolbar to show one group.

## Step 3: Exclude or include VMs

1. In the VM row, open the **Actions** menu and click **Exclude from Migration**. For a VM that is already excluded, the item reads **Include in Migration**.
2. To change several VMs, tick their checkboxes and click **Exclude from Migration** or **Include in Migration** in the toolbar that appears.

The tool shows the new status in the row and applies it to every later page.

## Step 4: Change a workload type or add a note

1. Open the row's **Actions** menu and click **Edit Workload Type**. Choose a category or type your own value, and click **Save**.
2. Open the menu again and click **Add Notes**. Type the note, for example the name of the application owner, and click **Save**. A VM with a note shows a **Has Notes** tag.
3. For several VMs, tick their checkboxes and click **Change Workload Type** or **Add Notes** in the toolbar.

**View Details** in the same menu opens the full VM record. **Clear All Overrides** removes your choices for that VM.

## Step 5: Save and share your choices

The tool keeps overrides in your browser's local storage, so exclusions, workload types and notes remain when you return with the same data.

- **Export Overrides** downloads your overrides as a JSON file.
- **Import Overrides** opens a window. Paste the JSON text and click **Import**.
- **Clear All** removes every override.
- The export icon in the table toolbar writes the table to CSV.

If you upload an RVTools file from a different environment and saved overrides exist, the tool shows a warning with two buttons. **Apply Anyway** keeps the overrides. **Clear Overrides** removes them.

## Next steps

[Assess ROKS and VSI readiness in the VCF Migration Tool](04-assess-roks-and-vsi-readiness.md) checks the in-scope VMs against each target.
