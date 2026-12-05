# Evidence: Design the VPC network

- Tabs Subnets, Security Groups, ACLs, Transit Gateway: `NetworkDesignPage.tsx` line 141 to 144. Route `/network-design`: `router.tsx`. Tabs on VSI page: `VSIMigrationPage.tsx`.
- Region list and `<region>-1..3` zones: `src/types/vpcDesign.ts`. Default `us-south`: `useVPCDesign.ts` line 42.
- Add Transit Gateway, Add Connection, connection types vpc, classic, directlink, gre: `NetworkDesignPage.tsx` lines 65, 288 to 319.
- Security group templates file: `src/data/vpcSecurityGroupTemplates.json`.
- **Contradiction with the old guide:** it said the Transit Gateway tab toggles a gateway on or off and offers VPC or Classic. The code adds named gateways with connections, and offers four connection types.
- Not re-checked: the description of ACLs as read-only; the round-robin zone spread (taken from the old guide; the code has a `distributeToZones` function).
