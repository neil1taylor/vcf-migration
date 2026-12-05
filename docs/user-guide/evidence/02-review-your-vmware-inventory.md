# Evidence: Review VMware inventory

- Hardware version 10 minimum, 14 target: `HW_VERSION_MINIMUM`, `HW_VERSION_RECOMMENDED` in `constants.ts`.
- Compute buckets: `ComputePage.tsx` lines 14 to 50. Storage colours (green under 50, amber from 50, red from 80): `getUtilizationColor` in `StoragePage.tsx`.
- Subnet editing steps, tile definitions, chart lists, Clusters/Hosts/Resource Pools features: old guide, not re-checked in code.
- **Contradiction:** the old guide said storage warns above 80 percent in yellow and above 90 percent in red. The code colours red from 80 percent and has no 90 percent step. The page follows the code.
