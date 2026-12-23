# One-page note: latency, cost, business case

## Latency (Bolna logs, 9 web calls on 23 Dec, synthetic caller)
| Hop | Median | Worst | Samples |
|---|---|---|---|
| LLM first token (Gemini 2.5 Flash) | 721 ms | 872 ms | 33 |
| TTS first audio (Sarvam) | 191 ms | 964 ms | 39 |
| Tool API (Mesa sandbox) | 244 ms | 587 ms | 10 |
| Last transcript to reply sent to TTS | 783 ms | 1536 ms | 24 |

The last row is computed from log timestamps and excludes endpointing (700 ms setting) and TTS first audio, so the pause a caller hears is longer (about 1.5 to 2 s median, estimate). STT per turn is not reported by Bolna for these calls.

## Cost (Bolna cost_breakdown, US cents)
9 calls, 599 s, 61.0 cents in total: about 6.1 cents per minute. Average per call: platform 2.33, TTS 1.41, LLM 0.24, STT 0.10, telephony 0 (web calls).
A full rebooking call (146 s) cost 13.75 cents, about Rs 12 (estimate at Rs 88 per dollar). Phone calls add telephony on top.

## Business case (all estimates until measured)
| Input | Value | Source |
|---|---|---|
| Human cost per call | Rs 85 (low end of Rs 85-150) | vendor blog, e-commerce, not airline: estimate |
| AI cost per call | Rs 15 | Rs 12 measured on web + telephony allowance: estimate |
| Cancellation calls per month | 10,000 | assumption |
| Transfer rate | 30% | assumption |

Net saving = 10,000 x 85 - 10,000 x 15 - 3,000 x 85 = Rs 4,45,000 per month (estimate).
Buyer: head of customer support. Payback needs an integration cost, which is not estimated here.
