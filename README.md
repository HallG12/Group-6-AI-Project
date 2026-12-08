Group 6: WOC Customer Support Prototype

KPMG-Sponsored IS Consulting Challenge (IS 3060) | Track B: AI and Analytics

Live demo: https://hallg12.github.io/Group-6-AI-Project/

The Problem

Wasatch Outfitters Collective (WOC) runs three stores in Downtown Salt Lake City, Sandy and Park City. Besides selling gear, it offers rentals, repairs, guided trips and corporate events. Customers ask the same routine questions about hours, rental prices, late fees and repair status, and staff answer them by hand at every store. When an issue does need a person, such as a refund, damaged gear or an upset customer, staff often start without context and the customer has to repeat the story.

WOC needs one front door for every customer question. Routine answers should be instant and accurate. Complex cases should reach staff with the full conversation attached.

Our Solution

A customer support web app that shows how an AI assistant can sit on top of a CRM.

- Customer Chat: customers pick their store and ask questions. The assistant answers only from WOC's policy sheet and never invents prices, policies or dates. It looks up repair tickets, shows rental availability by store and collects thumbs up or down on every answer.
- Human Handoff: refunds, fee waivers, damaged gear, frustrated customers, corporate events and anything off the policy sheet go to staff. The customer leaves contact details and gets a ticket number and an expected response time.
- Staff Inbox: the CRM view. Staff see every handed-off ticket with priority, reason, an AI-written summary and the full transcript, and can update its status. A stats bar tracks total chats, the share answered by AI, open tickets and the thumbs-up rate.

Team and Plan

Grant Hall | AI Prototype Lead
- Owns: M8, CRM and AI interaction test with failure cases and escalation rules. M10, vibe-coded prototype demo and prompt log.
- Slides: 8 and 10
- Points: 20

Riley Groebs | Process and CRM Lead
- Owns: M7, current-state process map. M3, future-state solution. M5, platform and CRM comparison. Also owns the repo and README.
- Slides: 5, 6 and 7
- Points: 15 + repo

Ahrin Ju | Data Analyst
- Owns: M2, Tableau dashboard, the insight for WOC managers and data limits.
- Slides: 4
- Points: 15

Addisen Greenwood | Business Case Lead
- Owns: M0 and M1, problem statement, stakeholders, business value and one-sentence recommendation. Also does the final deck edit.
- Slides: 1, 2 and 3
- Points: 15

Madison Mourad | Governance and Rollout Lead
- Owns: M9, risk register with 3+ risks and controls. M12, 30/60–90 day and 6–12 month roadmap with owners and metrics.
- Slides: 9 and 11
- Points: 15

How the Deck Flows

1. Why it matters (slides 1–3, Addisen): the WOC problem, who it affects, the business value and our recommendation.
2. What the data says (slide 4, Ahrin): the Tableau dashboard and its key insight for WOC managers.
3. How it works today and tomorrow (slides 5–7, Riley): current-state process map, future-state solution and the platform and CRM comparison.
4. Proof it works (slides 8 and 10, Grant): the CRM and AI interaction test with failure cases and escalation rules, then the live prototype demo and prompt log.
5. How to roll it out safely (slides 9 and 11, Madison): the risk register with controls and the 30/60–90 day and 6–12 month roadmap.

Repository Contents

- index.html: the full prototype in one self-contained file (HTML, CSS and JavaScript), hosted on GitHub Pages at the demo link above.
- README.md: this overview.

Notes for Reviewers

- Start with the demo link. It works on a phone or a laptop with nothing to install.
- Try these in the chat: a repair ticket from R-1001 to R-1005, "Can I rent skis for 3 days?", or "my rental binding cracked" to trigger a handoff. Then open the Staff Inbox to see the new ticket.
- The data is sample data. Repair tickets, rental counts, the three starter tickets and the baseline stats are all made up for the demo.
- The assistant is simulated. It matches questions to WOC's policy sheet with rules instead of calling a live AI model. A production version would connect a language model and a real CRM through a backend.
- Optional logging: the app can send chats and tickets to a Google Sheet through Google Apps Script. It stays off until a script URL is added to the SHEET_URL line in index.html.
