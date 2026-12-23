# IndiGo flight rebooking voice agent

Mesa School MRS #4 assessment simulation. Mock API and data. Not affiliated with or endorsed by IndiGo.

Outbound agent for a cancelled flight: verifies PNR + last name, offers up to 3 flights with free seats, rebooks after a clear yes or refunds after all are declined, and transfers to a human.

- Prompt: [`prompts/indigo-system-prompt.md`](prompts/indigo-system-prompt.md)
- Tool JSON (token redacted): [`bolna/tools/`](bolna/tools/)
- Components map and architecture: [`docs/02-architecture.md`](docs/02-architecture.md)
- Test log: [`tests/test-log.csv`](tests/test-log.csv), scenarios [`tests/scenarios.md`](tests/scenarios.md)
- [Open questions and known limits](docs/open-questions.md)

## Setup (Node 22+, no dependencies)
1. Copy `.env.example` to `.env.local` and fill `BOLNA_API_KEY`, `MESA_SANDBOX_API_TOKEN` (class token), `HUMAN_TRANSFER_NUMBER`.
2. In Bolna, make sure Gemini is available (connect your Google key at platform.bolna.ai/auth/google if needed).
3. `npm run setup-agent`, then put the printed `BOLNA_AGENT_ID` in `.env.local`. Run it again to update the agent.
4. Test in Agent Studio (Chat, Web Call). Read every tool call in Call History.
5. `npm start` opens the console at http://localhost:3000. `npm test` runs offline and read-only sandbox checks.

Manual fallback: create the agent in Agent Studio, paste the prompt, add each tool with "Write manually", replacing `<MESA_SANDBOX_API_TOKEN>`, then add Transfer Call.

## Shareable web call
Set `WEB_CALL_DOMAIN` to the domain you will deploy to, run `npm run setup-agent` (writes `web/config.js`), then deploy only the `web/` folder (for example `npx vercel web --prod`). Never deploy the console.
