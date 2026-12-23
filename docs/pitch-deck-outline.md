# Pitch: to the head of customer support (10 slides)

1. **Title.** IndiGo flight rebooking voice agent. Name, section. "Mesa simulation, not affiliated."
2. **Problem.** A cancellation sends a whole flight to the queue at once. DGCA data: industry cancellation rate 0.84% (Oct 2026); IndiGo 9.65% in Dec 2025 against 6.92% industry, the spike case. Passengers per flight: ~180 (estimate).
3. **Why voice, why now.** Calls them before they call you; verifies, rebooks or refunds in one call; parallel calls absorb the spike.
4. **Live demo.** Web-call link + 60-second recording (SB7K2P happy path).
5. **Call flow.** Happy path + wrong name, full flight, declines all. One diagram (`02-architecture.md`).
6. **Under the hood.** Sarvam STT, Gemini, Sarvam TTS, 4 tools, Transfer Call.
7. **Proof.** Pass/fail from `tests/test-log.csv`; latency median and worst from Call History.
8. **Business case.** Table from `one-page-note.md`.
9. **Risks.** (a) books without a clear yes: read-back + explicit yes; (b) wrong person: PNR + last name before any disclosure; (c) invented or unclear result: speak only API responses, never retry an unclear write, transfer.
10. **Pilot and ask.** 4 weeks: week 1 shadow test, week 2 10% of one route's cancellations, weeks 3-4 ramp. Go if resolution without human is at least 60%, zero writes without consent, median reply under 1.5 s, cost per resolved call below human. (Thresholds are proposals.) Ask: one route, API access, a human queue.

DGCA rights to mention: passenger chooses alternate flight or refund; compensation may also apply depending on notice given. Check the current CAR text (Section 3, Series M, Part IV) before quoting amounts. The agent does not discuss compensation: it transfers.

## Sources
- Oct 2026 traffic and cancellation rate: https://www.theweek.in/wire-updates/business/2026/11/30/domestic-air-passenger-traffic-slumps-5-pc-in-october-to-1-33-cr.html
- Dec 2025 rates (confirm on the article before using): https://www.freepressjournal.in/business/indigo-market-share-plunges-47-per-cent-after-december-operational-crisis-impacts-passenger-growth-nationwide
- DGCA cancellation rules: https://livefromalounge.com/wp-content/uploads/2023/12/D3M-M4-1.pdf (CAR copy, Rev. 3, 2019; check later revisions)
- Dec 2025 passengers affected: https://www.storyboard18.com/brand-marketing/indigo-cancellations-hit-over-9-8-lakh-passengers-in-december-dgca-data-shows-88945.htm
- Human cost per call, vendor blog: https://edesy.in/blog/ai-vs-human-call-center-cost-comparison-india-2026.md
