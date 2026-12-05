# Plan an IBM Cloud migration with VCF Migration Planning Tool

The VCF Migration Planning Tool turns an RVTools export of a VMware environment into an IBM Cloud migration plan with checks, sizing, waves, costs and reports.

This guide has one page for each task. Each page lists its steps and what the tool shows after each one. The same tool runs at `/user-guide` in the app, where a shorter on-screen version is shown.

## How the tool works

The tool runs in your web browser. You upload an RVTools export, and the tool reads the file in the browser and builds every view from it. You then review the inventory, choose which VMs are in scope, assess two IBM Cloud targets, plan the move and export the results. The tool plans the move. It does not create anything in IBM Cloud.

![The VMware administrator's RVTools export is uploaded to the VCF Migration Planning Tool in the browser. The tool assesses ROKS and VSI targets in IBM Cloud and exports reports and files.](images/migration-flow.drawio.svg)

The diagram shows the flow. Callout 1 is the upload of the RVTools export. Callout 2 is the tool, which assesses the two IBM Cloud targets, Red Hat OpenShift on IBM Cloud (ROKS) with OpenShift Virtualization and VPC virtual server instances (VSI). Callout 3 is the set of exports. [Download the editable diagram](images/migration-flow.drawio.svg). Grey items are targets that the tool plans for and does not create. Bold items are what the tool does.

## Terms used in this guide

- **RVTools:** a free utility that exports a VMware vSphere inventory to an Excel workbook. The tool reads this workbook.
- **vCenter:** the VMware management server that RVTools reads from.
- **ROKS:** Red Hat OpenShift on IBM Cloud. In this guide it is the target that runs VMs with OpenShift Virtualization.
- **VSI:** a virtual server instance, an IBM Cloud VPC virtual machine.
- **VPC:** a virtual private cloud, an isolated network in IBM Cloud.
- **MTV:** the Migration Toolkit for Virtualization, an OpenShift operator that moves VMs from VMware to OpenShift.
- **Wave:** a group of VMs that migrate together.

## Tasks

Do the tasks in this order the first time. Pages 4 to 7 can be done in any order after page 3.

1. [Upload RVTools data to the VCF Migration Planning Tool](01-upload-rvtools-data.md)
2. [Review VMware inventory in the VCF Migration Planning Tool](02-review-your-vmware-inventory.md)
3. [Set VM scope and workload types in the VCF Migration Tool](03-set-vm-scope-and-workload-types.md)
4. [Assess ROKS and VSI readiness in the VCF Migration Tool](04-assess-roks-and-vsi-readiness.md)
5. [Plan risks, waves and a timeline in the VCF Migration Tool](05-plan-risks-waves-and-timeline.md)
6. [Design the IBM Cloud VPC network in the VCF Migration Tool](06-design-the-vpc-network.md)
7. [Estimate IBM Cloud costs in the VCF Migration Planning Tool](07-estimate-ibm-cloud-costs.md)
8. [Turn on AI features in the VCF Migration Planning Tool](08-turn-on-ai-features.md)
9. [Export reports and hand over settings in VCF Migration Tool](09-export-reports-and-hand-over-settings.md)
10. [Look up terms, privacy and help for the VCF Migration Tool](10-look-up-terms-privacy-and-help.md)

## Where these come from

- RVTools: [https://www.robware.net/rvtools/](https://www.robware.net/rvtools/)
- IBM Cloud VPC documentation: [https://cloud.ibm.com/docs/vpc](https://cloud.ibm.com/docs/vpc)
- Red Hat OpenShift on IBM Cloud: [https://cloud.ibm.com/docs/openshift](https://cloud.ibm.com/docs/openshift)
