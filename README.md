# ScamShield

**Think before you click. Stay safe online.**

Most of us have received a message saying our bank account will be blocked, or that we’ve won a prize we never entered. Some are easy to laugh off. Others are convincing enough to fool a parent, a grandparent or a tired student.

I built ScamShield to help in that moment. Paste a message or a link, and it shows what looks suspicious, why it matters and what to do next, in English or Hindi.

**Live demo:** add your Vercel link here

## What it does

- Checks SMS, WhatsApp, email and job-offer text for common warning signs
- Checks links without ever opening them
- Gives a score from 0 to 100, with a Low, Medium or High level
- Highlights the suspicious phrases in your message
- Explains the result in plain English or Hindi
- Lets people share what they’ve seen through community reports
- Includes safety tips, emergency steps and a short “spot the scam” quiz

## How the score works

Fixed rules decide the score, not AI. Asking for an OTP, creating urgency or using a suspicious link each adds points, and you can see which ones matched. The AI only explains the result. If it’s unavailable, you get a built-in explanation instead.

| Score | Level |
|---|---|
| 0–29 | Low |
| 30–59 | Medium |
| 60–100 | High |

The rules live in `server/services/rules.js`, so they’re easy to change.

## Built with

React, Vite, Tailwind CSS, Node.js, Express, TiDB (MySQL), an OpenAI-compatible AI API (I use Groq) and Vercel.

## Run it locally

You’ll need Node.js 20.19+ or 22.12+.

```bash
# Backend
cd server
npm install
cp .env.example .env    # Windows Command Prompt: copy .env.example .env
npm run dev

# Frontend, in a second terminal
cd client
npm install
npm run dev
```

Then open http://localhost:5173.

Scanning works without any keys. For AI explanations, fill in the `AI_` values in `server/.env`. For community reports, fill in the `DB_` values and run `npm run db:setup` once from the `server` folder.

Run the tests with `npm test` inside `server`.

## API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/scan/message` | Check a message |
| POST | `/api/scan/url` | Check a link |
| GET | `/api/reports` | List recent reports |
| POST | `/api/reports` | Add a report |
| GET | `/api/health` | Check the server is running |

## Privacy

Scanned messages aren’t saved to the database. Before text goes to the AI provider, the server tries to mask OTPs, long numbers, email addresses and labelled passwords. Masking isn’t perfect, so please don’t paste real secrets.

Community reports are public. Don’t include names or personal details.

## What it can’t do

ScamShield looks for patterns, so it can miss new or cleverly worded scams, and it can flag genuine messages. **A low score doesn’t mean something is safe, and a high score doesn’t prove fraud.** When in doubt, contact the organisation through its official app or number.

Community reports aren’t verified or moderated yet.

## If you’ve been scammed in India

Call **1930** or report it at [cybercrime.gov.in](https://cybercrime.gov.in), and tell your bank straight away.

## What I’d like to add next

- Screenshot scanning
- More Indian languages
- Better detection, tested against more real examples
- Moderation for community reports

---

Built solo as a hackathon project by Uttkarsh.
