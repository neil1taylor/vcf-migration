# Review VMware inventory in the VCF Migration Planning Tool

Read the Dashboard and the infrastructure pages in the VCF Migration Planning Tool to learn what your VMware environment holds before you plan a move.

By the end of this task you will have:

- read the headline numbers for VMs, vCPUs, memory and storage;
- found VMs with an old hardware version, snapshots or other configuration issues;
- found datastores that are nearly full;
- corrected the subnet of a network row.

## Before you begin

- You uploaded an RVTools export. [Upload RVTools data to the VCF Migration Planning Tool](01-upload-rvtools-data.md) does this.

## Terms used on this page

- **Hardware version:** the VMware virtual hardware level of a VM, such as v14.
- **Thin and thick provisioning:** a thin disk takes space as the guest writes data. A thick disk takes all its space when created.
- **HA:** high availability, which restarts VMs on another host after a host failure.
- **DRS:** the Distributed Resource Scheduler, which balances VM load across hosts.
- **EVC:** Enhanced vMotion Compatibility, a cluster mode that sets one CPU feature level for all hosts.
- **Overcommitment ratio:** allocated vCPUs or memory divided by the physical amount.

## Step 1: Read the Dashboard

Open **Dashboard**. It summarizes the environment in metric tiles and charts.

| Tile | What it counts |
|---|---|
| Total VMs | The full RVTools inventory, including templates and infrastructure VMs. The migration scope is shown as a detail |
| Total vCPUs | Allocated virtual CPUs |
| Total Memory | Memory allocated to VMs |
| Provisioned Storage | Storage capacity allocated |
| In Use Storage | Storage consumed |

Table 1. Dashboard tiles.

The charts show VMs by power state (powered on, powered off, suspended), by guest operating system, and by hardware version. The hardware version chart separates v14 and later, v10 to v13 and versions under v10. The tool sets version 10 as the minimum for migration and version 14 as the target level. A configuration panel lists VMware Tools status, snapshots, CD-ROM connections and consolidation needs. Click a chart segment to filter, or hover a data point to see its value.

## Step 2: Check compute, storage and network

Open each page under **Infrastructure Details**.

- **Compute** shows histograms of vCPUs per VM (1-2, 3-4, 5-8, 9-16, 17-32 and 33+) and of memory per VM, the top consumers, average allocation and overcommitment ratios. Use it to find oversized and undersized VMs.
- **Storage** shows each datastore with capacity, used and free space, and thin and thick provisioning. The utilization colour is green under 50 percent, amber from 50 percent and red from 80 percent. Click a datastore to list its VMs.
- **Network** shows NIC types, port groups with VM counts and a guessed subnet for each port group. The tool guesses the subnet from IP addresses.

## Step 3: Check clusters, hosts and resource pools

- **Clusters** shows HA, DRS and EVC settings, host counts and overcommitment per cluster. Click a cluster to list its VMs.
- **Hosts** shows CPU model, cores and memory per host, the ESXi version spread and the VMs on each host.
- **Resource Pools** shows the pool tree with CPU and memory reservations, limits, shares and VM assignments.

**Data Tables** in the same menu lists the underlying rows.

## Step 4: Correct a subnet

The tool guesses subnets, and the Network page lets you correct them.

1. On **Network**, click a subnet cell in the Network Summary table.
2. Type the CIDR, for example `10.0.1.0/24`. Separate several CIDRs with commas.
3. Press Enter to save, or Escape to cancel.

The tool saves the value in your browser's local storage.

## Next steps

[Set VM scope and workload types in the VCF Migration Tool](03-set-vm-scope-and-workload-types.md) removes VMs that you will not migrate.
