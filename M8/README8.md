M8: CRM and AI Interaction Test

Owner: Grant Hall, AI Prototype Lead 

We tested the live WOC prototype with 26 scripted customer conversations on December 8, 2026. It passed 21, partly passed 1 and failed 4 (81%). Every routine question and every planned escalation passed (16 of 16). All five misses came from unscripted wording.

Live prototype: https://hallg12.github.io/Group-6-AI-Project/

Files in this folder

- M8 CRM and AI Interaction Test Report.pdf: the full write-up. Covers test setup, results, failure cases ranked by risk, escalation rules and fixes.
- M8 CRM and AI Interaction Tests.xlsx: all 26 test cases with the customer message, expected result, actual result and pass or fail.
- F9-christmas-hours-failure.png: annotated screenshot of the highest-risk failure, wrong hours given for a holiday.
- F4-busted-zipper-failure.png: annotated screenshot of damaged gear that never reached staff.
- F7-kayak-rental-failure.png: annotated screenshot of an incomplete answer about an item WOC doesn't rent.
- run-m8-tests.js: the script that replays all 26 tests against index.html, so anyone can reproduce the results.

Escalation rules in brief

The assistant hands off to a person for damaged gear, an upset customer, refunds, fee waivers, trip cancellations inside 48 hours, a request for a person, corporate events, and anything not on WOC's policy sheet. Damaged gear and upset customers get High priority. Staff receive a ticket with an AI summary, the full transcript and the customer's contact preference.
