M10: Vibe-Coded Prototype Demo and Prompt Log

Owner: Grant Hall, AI Prototype Lead | Deck slide 10

We built a working customer support app for WOC by prompting an AI coding assistant, without writing code by hand. Customers get instant answers from WOC's policy sheet, complex cases go to staff with full context, and a Staff Inbox works as the CRM view.

Live prototype: https://hallg12.github.io/Group-6-AI-Project/
Source code: index.html at the top level of this repository (one self-contained file).

Files in this folder

- Prompt Log for Vibe-Coded Website.md: every prompt used to build the prototype, in order, with what each one changed.
- WOC-Policy-Sheet.md: the policy sheet the assistant answers from. It covers hours, rentals, late fees, repairs, guided trips, corporate events, returns and response times.
- WOC Support Page Demo Video.mp4: the customer side. Shows routine questions, a repair lookup, a rental availability check and a handoff to a team member.
- WOC Ticket Support Video.mp4: the staff side. Shows handed-off tickets in the Staff Inbox with priority, an AI summary, the full transcript, status updates and the stats bar.

Try it yourself

- Enter a repair ticket from R-1001 to R-1005.
- Ask "Can I rent skis for 3 days?"
- Type "my rental binding cracked" to trigger a handoff, fill in the form, then open the Staff Inbox tab.

Notes

- All data is sample data made up for the demo.
- The assistant uses rules that match questions to WOC's policy sheet. It does not call a live AI model. See the M8 folder for where this breaks and the fixes.
