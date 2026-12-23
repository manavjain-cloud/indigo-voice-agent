# One-page note: latency, cost, business case

## Latency (Bolna logs, 16 web calls on 23 Dec, synthetic caller)
| Hop | Median | Worst | Samples |
|---|---|---|---|
| LLM first token (Gemini 2.5 Flash) | 766 ms | 943 ms | 75 |
| TTS first audio (Sarvam) | 188 ms | 1377 ms | 85 |
| Tool API (Mesa sandbox) | 526 ms | 684 ms | 24 |
| Last transcript to reply sent to TTS | 886 ms | 1726 ms | 54 |

The last row is computed from log timestamps and excludes endpointing (700 ms setting) and TTS first audio, so the pause a caller hears is longer (about 1.5 to 2 s median, estimate). STT per turn is not reported by Bolna for these calls.

## Cost (Bolna cost_breakdown, US cents)
16 calls, 1291 s, 117.0 cents in total: about 5.4 cents per minute. Average per call: platform 2.50, TTS 1.85, LLM 0.30, STT 0.12, telephony 0 (web calls).
A full rebooking call (146 s) cost 13.75 cents, about Rs 12 (estimate at Rs 88 per dollar). Phone calls add telephony on top.

## Business case (all estimates until measured)
| Input | Value | Source |
|---|---|---|
| Human cost per call | Rs 85 (3 minutes at about Rs 28 per agent minute) | edesy.in vendor blog gives Rs 25-30 per minute; 3-minute call length is assumed: estimate |
| AI cost per call | Rs 15 | Rs 12 measured on web + telephony allowance: estimate |
| Cancellation calls per month | 10,000 | assumption |
| Transfer rate | 30% | assumption |

Net saving = 10,000 x 85 - 10,000 x 15 - 3,000 x 85 = Rs 4,45,000 per month (estimate).
Buyer: head of customer support. Payback: about 2.3 months at an assumed set-up cost of Rs 10 lakh (estimate).
