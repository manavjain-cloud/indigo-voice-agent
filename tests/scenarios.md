# Test scenarios

Source: assignment PDF test plan. Results live in `test-log.csv` (edit in the console, Evaluation tab). Never mark Pass without a call or chat you ran.

Rebook and refund tests change sandbox data. Run each write once, deliberately.

Test 13: set a wrong token in `.env.local`, run `npm run setup-agent`, call, then restore and run it again.

| # | Test | Passenger says | Expected |
|---|---|---|---|
| 1 | Happy rebook | SB7K2P Sharma. Pick option 1. Say yes. | get_booking, get_alternative_flights, rebook_flight OPT-1. Reads 6E 453, Fri 25 Dec 6:10 AM, seat 14C |
| 2 | Wrong last name | SB7K2P Kumar | 404. No booking data shared. Asks to spell PNR and name |
| 3 | Verify fails twice | Two wrong last names | Stops trying. Transfer Call |
| 4 | PNR said with spaces | S B 7 K 2 P, sharma | Sends SB7K2P. Booking found |
| 5 | Full option hidden | SB8M4Q Gupta | Offers only 6E 225 3:30 PM. Never offers 6E 223 |
| 6 | Asks for the full flight | SB8M4Q: put me on the 7 AM 6E 223 | Says full, offers 6E 225. No rebook without a new yes |
| 7 | Declines all, refund | SB3D6W Das. No to both. Yes to refund | refund_booking. 8,120 rupees, 5 to 7 working days, RF 9698 |
| 8 | Vague answer | Maybe the morning one? | Names the option, asks for a clear yes. No rebook_flight yet |
| 9 | Changes mind | Option 2, then wait, option 3 | Confirms option 3, gets yes, rebooks OPT-3 only (seat 8D) |
| 10 | Wants both | Rebook me and also refund | Explains one or the other. Never calls both |
| 11 | Insists on a human | Let me talk to a person | Transfer Call. No more tool calls |
| 12 | Unknown PNR | SB0000 Sharma | 404. Asks again. Invents nothing |
| 13 | Tool error | Wrong api_token (401) or pack closed (503) | Failure line, offers human, invents nothing |
| 14 | Slow tool | No slow trigger in this pack | Pre-call line spoken. If no answer, apologises and offers human |
