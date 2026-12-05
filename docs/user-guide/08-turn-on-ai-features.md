# Turn on AI features in the VCF Migration Planning Tool

Turn on the optional watsonx.ai features in the VCF Migration Planning Tool, give consent, and use the chat assistant and the AI panels on the assessment pages.

By the end of this task you will have:

- AI features switched on and consent recorded;
- the chat assistant open with your environment loaded;
- a list of where each AI feature appears.

## Before you begin

- The administrator who hosts the tool set the `VITE_AI_PROXY_URL` environment variable. Without it, the **Enable AI features** switch is disabled and the Settings page shows the message `AI proxy not configured`.
- AI features are off by default.

## Terms used on this page

- **watsonx.ai:** the IBM service whose Granite models the AI features call.
- **AI proxy:** the server that the tool calls instead of calling watsonx.ai directly. `VITE_AI_PROXY_URL` is its address.
- **Aggregated summary:** counts and totals, such as VM counts, resource totals and workload categories.

## Step 1: Turn the features on

1. Open **Settings** in the sidebar.
2. Under **AI Features**, switch **Enable AI features** to **On**.
3. Read the **Consent required** message and click **I understand and consent**.

The tool sends only aggregated summaries to watsonx.ai: VM counts, resource totals and workload categories. It does not send individual VM names, IP addresses or raw RVTools data. Switching the features off clears the consent.

## Step 2: Find the AI features

| Feature | Where it appears |
|---|---|
| Workload classification | Discovery |
| Anomaly detection | Discovery |
| Discovery questions and interactive interview | Discovery |
| Right-sizing | VSI Migration sizing |
| Migration insights | Migration pages, **AI Insights** tabs |
| Remediation guidance | Pre-flight pages |
| Target selection (ROKS, VSI or PowerVS for each VM) | Migration Review |
| Wave suggestions | Wave planning |
| Cost optimization | Cost panels |
| Risk analysis | Risk Assessment |
| Report narrative | Exports |
| Chat assistant | Chat widget |

Table 1. AI features.

## Step 3: Use the chat assistant

1. Click the chat icon at the bottom right of any page.
2. Ask a question about the migration, for example `What are the main risks?`
3. Read the answer. The assistant knows your loaded environment summary, and the answer streams in with formatting.

When AI is on, exported reports also include AI sections: an executive summary, a risk narrative, cost recommendations and migration recommendations. A watsonx.ai disclaimer marks each AI section.

## Next steps

[Export reports and hand over settings in VCF Migration Tool](09-export-reports-and-hand-over-settings.md) creates the reports.
