# Nine Checks

Note: `01_The_Nine_Checks_IndiGo.txt` in the project folder is empty (0 bytes). This follows the wording of the build brief.

## Kill switches (any NO: do not build)
| # | Check | Answer | In this build |
|---|---|---|---|
| 01 | Problem real? | Yes | Cancellations create call spikes; agent calls the passenger first |
| 02 | Workflow repeated? | Yes | One fixed sequence: verify, explain, offer, confirm, rebook or refund |
| 03 | Input available? | Yes | Mesa Sandbox gives booking and options; passenger gives PNR and last name |

## Sizing (any NO: reduce scope)
| # | Check | Answer | In this build |
|---|---|---|---|
| 04 | Output valuable? | Yes | A new flight with seat, or a refund number. Talk alone is not success |
| 05 | Impact measurable? | Yes | Resolution and transfer rate, call duration, latency, cost per call |
| 08 | ROI worth it? | Yes, to be validated | See `one-page-note.md`; inputs marked estimate |

## Boundary (any NO: add a human)
| # | Check | Answer | In this build |
|---|---|---|---|
| 06 | Failure risk acceptable? | Yes, with guardrails | No disclosure before verify, no write without yes, no retry of unclear writes |
| 07 | Judgment protected? | Yes | Passenger chooses; agent never picks or books on its own |
| 09 | Owner clear? | Yes | IndiGo: systems and policy. Passenger: decision. Humans: exceptions |

Limit: the consent rules are enforced by the system prompt and tool descriptions, not by code. The sandbox rejects full or unknown options but cannot check that the passenger said yes. A production system should confirm consent server-side.
