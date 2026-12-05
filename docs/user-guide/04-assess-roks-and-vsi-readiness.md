# Assess ROKS and VSI readiness in the VCF Migration Tool

Run pre-flight checks and size worker nodes or server profiles in the VCF Migration Planning Tool for ROKS with OpenShift Virtualization and for VPC VSI.

By the end of this task you will have:

- a list of blockers and warnings for each target;
- the operating system status of each VM for ROKS;
- a worker node sizing for ROKS, with OpenShift Data Foundation (ODF) storage;
- an IBM Cloud VSI profile for each VM.

## Before you begin

- You set the VM scope. [Set VM scope and workload types in the VCF Migration Tool](03-set-vm-scope-and-workload-types.md) does this.
- The checks run on powered-on VMs that are not templates.

## Terms used on this page

- **Blocker:** a check result that stops a VM from migrating until you fix the cause.
- **Warning:** a check result that you can migrate with, but that needs a decision or a setting change.
- **RDM:** raw device mapping, a VMware disk that points to a LUN directly.
- **CBT:** changed block tracking, a VMware feature that lists changed disk blocks.
- **ODF:** OpenShift Data Foundation, software-defined storage based on Ceph.
- **Profile:** an IBM Cloud machine shape. A VSI profile such as `bx2-4x16` has 4 vCPUs and 16 GiB of memory. Families are balanced (`bx2`), compute (`cx2`) and memory (`mx2`).
- **Bare metal profile:** the shape of a ROKS worker node. The tool offers balanced (`bx2d`), compute (`cx2d`) and memory (`mx2d`) families.

## Step 1: Run the ROKS pre-flight checks

Open **Migration Assessment**, click **ROKS Migration** and open the **Pre-Flight Checks** tab. The tool checks each VM and reports the results in Table 1.

| Check | Result when it fails |
|---|---|
| VMware Tools installed | Blocker |
| Snapshots older than 30 days | Blocker |
| RDM disks | Blocker |
| Shared (multi-writer) disks | Blocker |
| Independent disk mode | Blocker |
| VMware Tools running | Warning |
| CD-ROM connected | Warning |
| Hardware version under 10 | Warning |
| CBT not enabled (needed for warm migration) | Warning |
| VM name not RFC 1123 compliant (lowercase letters, digits and hyphens) | Warning |
| CPU hot plug or memory hot plug on (the setting is turned off after migration) | Warning |
| Guest hostname not set | Warning |
| Operating system not compatible with OpenShift Virtualization | Warning |

Table 1. ROKS pre-flight checks.

## Step 2: Read the operating system status

Open the **OS Compatibility** tab. The tool compares each guest operating system with the Red Hat certified guest operating system list. A system is fully supported, supported with caveats, or unsupported. Green, yellow and red mark them. The **Complexity** tab scores each VM, and the wave planning in [the next page](05-plan-risks-waves-and-timeline.md) uses the scores.

## Step 3: Size the ROKS worker nodes

Open the **Sizing** tab.

1. Read the computed vCPU, memory and storage requirement.
2. Choose how storage is counted. **Disk Capacity** uses the full disk sizes. **In Use** counts consumed storage including snapshots. **Provisioned** counts allocated capacity including thin-provisioned space, and is marked conservative.
3. Choose a bare metal profile family.
4. In the ODF settings, set the replica factor, the operational capacity and the other values that the tab lists. The tab shows the free-space share as 100 percent minus the operational capacity.

The tab shows the node count and capacity that result.

## Step 4: Run the VSI pre-flight checks and pick profiles

Open **VSI Migration**, then the **Pre-Flight Checks** tab.

| Check | Result when it fails |
|---|---|
| Boot disk under 10 GB | Blocker |
| Boot disk over 250 GB | Blocker |
| More than 12 disks | Blocker |
| Memory over 1 TB | Blocker |
| Operating system not supported in IBM Cloud VPC | Blocker |
| Old snapshots, RDM disks, shared disks | Blocker |
| Memory over 512 GB | Warning |
| Disk over 2 TB | Warning |
| VMware Tools missing | Warning |

Table 2. VSI pre-flight checks.

Open the **Sizing** tab. The tool maps each VM to a VSI profile. The table lists the source vCPUs, memory and NICs, a recommendation, the target profile, the target vCPUs and memory, storage and storage tier. Change a profile in the **Target Profile** column. Click **Custom Profiles** to define your own profile. **Clear All Overrides** returns every VM to its automatic profile.

## Step 5: Use the MTV workflow

On the ROKS page, the **MTV Workflow** tab explains how the Migration Toolkit for Virtualization moves the VMs. **Export MTV YAML** on that tab downloads the migration templates. The **Network Design** tab of the VSI page is covered in [Design the IBM Cloud VPC network](06-design-the-vpc-network.md). The **AI Insights** tabs are covered in [Turn on AI features](08-turn-on-ai-features.md).

## Next steps

[Plan risks, waves and a timeline in the VCF Migration Tool](05-plan-risks-waves-and-timeline.md) groups the VMs into waves.
