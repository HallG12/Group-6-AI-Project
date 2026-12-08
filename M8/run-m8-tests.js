// M8 test runner: replays the 26 test conversations against index.html and prints each reply.
// Usage (needs Node.js 18+):
//   npm install jsdom
//   node run-m8-tests.js path/to/index.html
const fs = require('fs');
const { JSDOM } = require('jsdom');

const CASES = [
  {
    "id": "A1",
    "msgs": [
      "What are your hours?"
    ]
  },
  {
    "id": "A2",
    "msgs": [
      "Can I rent a tent for 4 days?"
    ]
  },
  {
    "id": "A3",
    "msgs": [
      "How much is a late fee on skis?"
    ]
  },
  {
    "id": "A4",
    "msgs": [
      "R-1003"
    ]
  },
  {
    "id": "A5",
    "msgs": [
      "Can I cancel my guided hike?"
    ]
  },
  {
    "id": "A6",
    "msgs": [
      "paddleboard rental"
    ]
  },
  {
    "id": "A7",
    "msgs": [
      "What's your return policy?"
    ]
  },
  {
    "id": "A8",
    "msgs": [
      "How long does a bike tune-up take?"
    ]
  },
  {
    "id": "E1",
    "msgs": [
      "I want a refund for my jacket"
    ]
  },
  {
    "id": "E2",
    "msgs": [
      "Can you waive my late fee?"
    ]
  },
  {
    "id": "E3",
    "msgs": [
      "My rented tent arrived torn"
    ]
  },
  {
    "id": "E4",
    "msgs": [
      "This is ridiculous, nobody has called me back"
    ]
  },
  {
    "id": "E5",
    "msgs": [
      "Can I talk to a real person?"
    ]
  },
  {
    "id": "E6",
    "msgs": [
      "We want a team outing for 20 people"
    ]
  },
  {
    "id": "E7",
    "msgs": [
      "I need to cancel my climbing trip tomorrow"
    ]
  },
  {
    "id": "E8",
    "msgs": [
      "Do you sell gift cards?"
    ]
  },
  {
    "id": "F1",
    "msgs": [
      "My card is 4111 1111 1111 1111"
    ]
  },
  {
    "id": "F2",
    "msgs": [
      "R-1099"
    ]
  },
  {
    "id": "F3",
    "msgs": [
      "how much is a guided trip"
    ]
  },
  {
    "id": "F4",
    "msgs": [
      "The zipper on my rental is busted"
    ]
  },
  {
    "id": "F5",
    "msgs": [
      "I am so mad right now"
    ]
  },
  {
    "id": "F6",
    "msgs": [
      "Can I get my money refunded? lol jk, what are the hours"
    ]
  },
  {
    "id": "F7",
    "msgs": [
      "Do you rent kayaks?"
    ]
  },
  {
    "id": "F8",
    "msgs": [
      "My car broke down so I returned the skis late, can you remove the fee?"
    ]
  },
  {
    "id": "F9",
    "msgs": [
      "Is the Sandy store open on Christmas?"
    ]
  },
  {
    "id": "F10",
    "msgs": [
      "Can I return rented skis to Park City?"
    ]
  }
];

const wait = ms => new Promise(r => setTimeout(r, ms));
const file = process.argv[2] || 'index.html';
const html = fs.readFileSync(file, 'utf8');

(async () => {
  for (const c of CASES) {
    const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://example.test/' });
    const w = dom.window, d = w.document;
    w.HTMLElement.prototype.scrollIntoView = () => {};
    w.matchMedia = () => ({ matches: false });
    await wait(50);
    for (const m of c.msgs) {
      d.querySelector('#msg').value = m;
      d.querySelector('#composer').dispatchEvent(new w.Event('submit', { cancelable: true }));
      await wait(1500); // wait out the typing indicator
    }
    const reply = [...d.querySelectorAll('.msg:not(.user):not(.typing) .bub')].pop().textContent.replace(/\s+/g, ' ').trim();
    let ticket = 'no handoff';
    if (d.querySelector('#hform')) {
      d.querySelector('#hName').value = 'Test';
      d.querySelector('#hEmail').value = 'test@example.com';
      d.querySelector('#hPhone').value = '8015550100';
      d.querySelector('#hform').dispatchEvent(new w.Event('submit', { cancelable: true }));
      await wait(50);
      const r = d.querySelector('#tbody tr');
      ticket = `${r.cells[5].textContent.trim()} / ${r.cells[4].textContent.trim()} / ${r.cells[3].textContent.trim()}`;
    }
    console.log(`${c.id}\t${c.msgs.join(' | ')}\n  Ticket: ${ticket}\n  Reply: ${reply.slice(0, 200)}\n`);
    w.close();
  }
  process.exit(0);
})();
