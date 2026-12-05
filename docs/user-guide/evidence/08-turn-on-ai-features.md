# Evidence: Turn on AI features

- Switch, disabled without proxy, message `AI proxy not configured`, consent message and button, consent cleared when off: `SettingsPage.tsx` lines 246 to 290.
- Feature list: hooks in `src/hooks/useAI*.ts` and panels in `src/components/ai/`. Locations are from the old guide, not re-checked.
- Data sent: consent text in `SettingsPage.tsx`. Chat widget mounted in `AppLayout.tsx`.
- **Difference from the old guide:** it said the app tests connectivity after the switch is turned on. The code requires `VITE_AI_PROXY_URL` and consent; no connectivity test step was found, so the page omits it.
