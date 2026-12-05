# Estimate IBM Cloud costs in the VCF Migration Planning Tool

Price the ROKS or VSI target by region and discount type, add networking components, and read the monthly and annual totals.

By the end of this task you will have:

- a monthly and an annual cost for the ROKS target and for the VSI target;
- a region and a discount applied to the price;
- the cost of gateways and load balancers in the total;
- the pricing source that the figures came from.

## Before you begin

- You assessed the targets. [Assess ROKS and VSI readiness in the VCF Migration Tool](04-assess-roks-and-vsi-readiness.md) does this.

## Terms used on this page

- **On-demand pricing:** pay-as-you-go, with no commitment.
- **Reserved pricing:** a lower price for a one-year or three-year commitment.
- **BOM:** bill of materials, the itemised cost list.
- **ACM:** Red Hat Advanced Cluster Management.
- **ROV:** IBM Cloud Red Hat OpenShift Virtualization. The tool prices its OpenShift licence at 25 percent of the ROKS rate, an estimate that is not yet in the IBM Cloud Global Catalog.

## Step 1: Open a cost panel

The **Cost Estimation** tab on the **ROKS Migration** page and on the **VSI Migration** page holds the panel.

## Step 2: Choose the region and the pricing

1. In **Region**, choose a region. The list shows the price change against the base. Dallas and Washington DC have no change. London, Frankfurt, Madrid and Toronto add 5 percent. Tokyo, Osaka and Sydney add 10 percent. Sao Paulo adds 15 percent.
2. In **Pricing**, choose the discount.

| Pricing | Discount |
|---|---|
| On-Demand | 0 percent |
| 1-Year Reserved | 20 percent |
| 3-Year Reserved | 40 percent |
| Enterprise Agreement | 30 percent |

Table 1. Discount options in the bundled pricing.

## Step 3: Set the options

On the ROKS panel, choose the ODF tier and turn **Advanced Cluster Management (ACM)** on or off. On both panels, turn on the networking components you need: **VPN Gateway**, **Transit Gateway** and **Public Gateway** (each with a count), and **Load Balancers**.

## Step 4: Read the result

The tiles show the monthly and annual cost. The ROKS panel also shows annual savings and the ROV monthly and annual cost. The line-item table lists the cost by category: compute, licensing (ROKS), storage, ODF (ROKS) and networking.

A label shows where the prices came from. **Live API** (green) means prices from the IBM Cloud Global Catalog. **Cache** (grey) means locally cached or bundled prices. A warning appears when pricing is incomplete.

## Next steps

[Export reports and hand over settings in VCF Migration Tool](09-export-reports-and-hand-over-settings.md) writes the costs into a bill of materials.
