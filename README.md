# 🎟️ Izzy Africa — Passmark Test Suite

> A Passmark-powered test suite that breaks the ticket purchase flow on [izzy.africa](https://www.izzy.africa) before it breaks in production.
> Submitted for the [Breaking Apps Hackathon](https://hashnode.com) — `#BreakingAppsHackathon`

---

## What is this?

This test suite uses [Passmark](https://github.com/bug0inc/passmark) to simulate real user behaviour on izzy.africa — an event ticketing platform — and verify that the core ticket purchase flow works end to end.

Instead of writing brittle CSS selectors or XPath queries, Passmark lets you describe what a user would do in plain English. Two AI models collaborate under the hood: **Google Gemini** executes the steps, and **Claude** independently verifies the assertions. If they disagree, something is broken.

---

## Flow Under Test

```
User lands on event page
      ↓
Available tickets are visible
      ↓
User clicks "Buy Ticket"
      ↓
Checkout page loads with correct ticket details
      ↓
User fills in contact information
      ↓
Free ticket → immediate confirmation
Paid ticket → Paystack payment link returned
```

---

## Prerequisites

- Node.js 18+
- pnpm (or npm)
- A Google Generative AI API key → [aistudio.google.com](https://aistudio.google.com)
- An Anthropic API key → [console.anthropic.com](https://console.anthropic.com)

---

## Setup

**1. Clone the repo**
```bash
git clone https://github.com/your-username/izzy-passmark-tests
cd izzy-passmark-tests
```

**2. Install dependencies**
```bash
pnpm install
# or
npm install
```

**3. Install Playwright browsers**

For all supported browsers:
```bash
npx playwright install
```

For Firefox only:
```bash
npx playwright install firefox
```

For Chromium only:
```bash
npx playwright install chromium
```

> **Note:** WebKit (Safari) requires macOS 13 or later. If you're on an older macOS, use Firefox or Chromium.

**4. Set up environment variables**

Create a `.env` file in the root of the project:
```bash
cp .env.example .env
```

Then fill in your keys:
```env
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxx
GOOGLE_GENERATIVE_AI_API_KEY=AIzaxxxxxxxxxxxxxxxx
```

---

## Running the Tests

**Run all tests (default browser):**
```bash
npx playwright test
```

**Run on Firefox:**
```bash
npx playwright test --project=firefox
```

**Run on Chromium:**
```bash
npx playwright test --project=chromium
```

**Run in headed mode (watch the browser):**
```bash
npx playwright test --headed --project=firefox
```

**Run a specific test file:**
```bash
npx playwright test tests/purchase.spec.ts --headed --project=firefox
```

---

## Test Structure

```
izzy-passmark-tests/
├── tests/
│   └── purchase.spec.ts   # Core ticket purchase flow
├── .env                   # Your API keys (never commit this)
├── .env.example           # Template for env setup
├── playwright.config.ts   # Playwright configuration
└── README.md
```

---

## How Passmark Works

Each test is made up of two parts:

**`steps`** — plain English instructions that tell Gemini what to do on the page:
```ts
steps: [
  { description: "Navigate to https://www.izzy.africa/behind-events-50" },
  { description: "Wait for the event page to fully load" },
  { description: "Click on the 'Buy Ticket' button" },
]
```

**`assertions`** — plain English checks that Claude verifies independently after the steps run:
```ts
assertions: [
  { assertion: "The Available Tickets section is visible" },
  { assertion: "A Buy Ticket button is visible" },
]
```

The separation between executor (Gemini) and verifier (Claude) is intentional — one model shouldn't grade its own work.

---

## Environment Variables Reference

| Variable | Description | Where to get it |
|---|---|---|
| `ANTHROPIC_API_KEY` | Used by Claude for assertions | [console.anthropic.com](https://console.anthropic.com) |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Used by Gemini for step execution | [aistudio.google.com](https://aistudio.google.com) |

---

## Notes

- The `REDIS_URL not set` warning in the logs is expected and harmless — it just means step caching is disabled. Tests will still run fine, they'll just call the AI on every run instead of replaying cached actions.
- Free tier on Google AI Studio is sufficient for Gemini. Anthropic requires a small credit top-up (a few dollars covers extensive testing).
- Tests are scoped to the live [behind-events-50](https://www.izzy.africa/behind-events-50) event on izzy.africa.

---

## License

MIT