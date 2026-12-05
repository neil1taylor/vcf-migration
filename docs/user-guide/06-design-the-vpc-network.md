# Design the IBM Cloud VPC network in the VCF Migration Tool

Map your VMware port groups to VPC subnets across three zones, review the suggested security groups and network ACLs, and add Transit Gateway connections.

By the end of this task you will have:

- a target IBM Cloud region and its three zones;
- a subnet for each port group, edited as you need;
- security group rules by workload type and read-only ACL suggestions;
- optional Transit Gateways with connections.

## Before you begin

- You uploaded an RVTools export that includes the `vNetwork` sheet. [Upload RVTools data to the VCF Migration Planning Tool](01-upload-rvtools-data.md) explains the sheets.

## Terms used on this page

- **Port group:** a VMware virtual switch network that VMs attach to.
- **Zone:** one of three availability zones in an IBM Cloud region, named `<region>-1`, `<region>-2` and `<region>-3`.
- **Security group:** a set of allow rules for traffic to and from the network interfaces in it.
- **ACL:** a network access control list, a set of allow and deny rules for a whole subnet.
- **Transit Gateway:** an IBM Cloud service that connects VPCs and other networks.

## Step 1: Open the Network Design

Open **Migration Assessment**, click **VSI Migration** and open the **Network Design** tab. The same design also opens at `/network-design`. The tool builds the design by taking the port groups from the `vNetwork` data, mapping each to a subnet, spreading the subnets over the three zones in turn, generating security groups from the workload types and suggesting ACLs for each subnet.

## Step 2: Choose the region

Select the region in **Select region**. The default is Dallas (us-south). The choice sets the zone names, for example `us-south-1`, `us-south-2` and `us-south-3`. The topology diagram shows the region, the VPC and one column for each zone, with subnets coloured by workload type. The tiles count subnets, zones in use, security groups and VMs mapped.

## Step 3: Edit the subnets

Open the **Subnets** tab. Each row shows the subnet name, the source port group, the CIDR, the zone, the VM count and the security group. Edit the name, CIDR and zone in the row.

## Step 4: Review security groups and ACLs

- **Security Groups** lists inbound and outbound rules for each workload type, with protocol, port range and source or destination. The rules come from the templates in `src/data/vpcSecurityGroupTemplates.json`.
- **ACLs** lists suggested rules for each subnet, with direction, action, protocol, port range and source or destination. The tab is read-only.

## Step 5: Add a Transit Gateway

Open **Transit Gateway** and click **Add Transit Gateway**. Name the gateway, click **Add Connection** and set the connection. The connection types are VPC, Classic Infrastructure, Direct Link and GRE Tunnel.

## Next steps

[Estimate IBM Cloud costs in the VCF Migration Planning Tool](07-estimate-ibm-cloud-costs.md) prices the design.
