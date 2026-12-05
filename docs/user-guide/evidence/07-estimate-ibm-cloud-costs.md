# Evidence: Estimate IBM Cloud costs

- Region multipliers and discounts: `regions` and `discounts` in `src/data/ibmCloudConfig.json`. Region and Pricing selects, ACM toggle, VPN, Transit and Public Gateway toggles, Load Balancers, ROV tiles: `CostEstimation.tsx`. Live API and Cache labels: `src/components/pricing/`.
- ROV priced at 25 percent of the ROKS OpenShift licence, estimated: `ove.ocpLicense.description` in `ibmCloudConfig.json`.
- **Contradictions with the old guide:** it gave the 3-year discount as about 35 percent (data: 40) and omitted the Enterprise Agreement (30 percent). It listed Floating IPs as a networking option; the panel has Public Gateway instead. It listed US, Europe and Asia Pacific regions only; there are ten regions including Madrid, Toronto and Sao Paulo.
- Not re-checked: ODF tier names; the category rows of the line-item table.
