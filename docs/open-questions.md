# Open questions and discrepancies

1. **Notify endpoint (graded).** The brief asks for one Telegram or email action through the sandbox notify endpoint. The airline pack documents none, and the sandbox spec (`/openapi.json`, checked 23 Dec) lists no notify route for any pack. Nothing was faked. Needed from instructor: URL, method, auth, payload, and how the student code maps to the Telegram chat.
2. Brief's sample airline problem mentions Telegram plus email and one customer record across channels; the IndiGo pack does not. Following the IndiGo pack.
3. Nine Checks text file is empty.
4. **Human transfer fails on web calls** (tested 23 Dec: `unsupported transfer provider freeswitch`). The agent calls the tool correctly, but the result is not passed back to the model, so the transfer tool itself now speaks a line telling the caller to call support (verified 23 Dec, call e442a9f3). Needs a phone call to verify; the Bolna account has no phone number of its own.
5. Bolna's API docs do not fully document custom functions in the create-agent body. `npm run setup-agent` reads the agent back; if tools are missing, paste `bolna/tools/*.json` in the Tools tab.
6. Refund timeline is taken from the API response, not promised.
