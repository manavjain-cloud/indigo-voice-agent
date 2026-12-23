# Architecture (as built)

![Components map](../IndiGo_Voice_AI_Components_Map_Executive.jpg)

```mermaid
flowchart LR
  P[Passenger] <--> B[Bolna: phone or web call]
  B --> STT[Sarvam saaras v4] --> LLM[Gemini + system prompt] --> TTS[Sarvam bulbul v3] --> B
  LLM --> T[4 custom functions] --> M[(Mesa Sandbox API)]
  LLM --> H[Bolna Transfer Call] --> A[Human]
  C[Local console] -->|server-side Bolna key| B
  W[web/ call page, public key] --> B
```

| Layer | Implementation |
|---|---|
| Call | Bolna outbound `POST /call`, or web call page using a public `pk_` key |
| Voice | Sarvam STT and TTS, streaming; interruption after 2 words |
| Brain | Gemini (default `gemini-2.5-flash`), temperature 0.1, short replies |
| Tools | `bolna/tools/*.json`, token injected at setup time, never stored in git |
| State | The LLM's conversation context. No database, no state service |
| Human | Transfer Call, added only when `HUMAN_TRANSFER_NUMBER` is set |
| Evidence | Bolna Call History, console, `tests/test-log.csv` |

State flow (held by the prompt): verify, booking verified, options presented, option selected, yes pending, rebooked; or all declined, refund yes pending, refunded. Any point can go to transferred. A changed choice cancels the earlier yes.

No web app is needed for the call itself. The console is a local testing tool.

## Why this stack, and at 10,000 calls a day
Bolna handles audio, turn-taking and tool execution, so there is no orchestration code to run. At scale: server-side consent and idempotency in front of the write APIs, concurrency limits, provider fallback for LLM and STT, data residency in India, and monitoring of transfer rate and failed tool calls. None of this is built here.

## Provider failure
No automatic LLM, STT or TTS fallback is configured. If one goes down the call fails; the passenger can be routed to the human queue. This is a known limit.
