# NextMove.ai

**Case interview practice for working professionals switching into consulting, product, technology and AI roles.**

Live demo: https://claude.ai/artifact/HnMvpPpxMC6B8dpf1cJAMG

## What it does

- **100 real-world business cases** across Consulting, Product Management, Technology, AI and Business strategy, filterable by track and difficulty.
- **Answer by typing or speaking.** Voice answers use the browser's speech recognition.
- **AI scoring** on five criteria (Structure, Insight, Analysis, Recommendation, Communication), with strengths, gaps, the key points covered and a model answer.
- **Case timer** with Start, Pause and Stop, plus encouraging nudges.
- **Progress dashboard** and attempt history, saved in the browser.
- **AI Daily:** five AI news stories a day as a swipeable card stack.
- **Frameworks** for each track, and a fully responsive layout for phones.

## Built with

- Plain HTML, CSS and JavaScript in one page; no framework.
- A Vercel serverless function (`api/score.js`) that calls Claude Opus 5.5 through the official Anthropic SDK with structured JSON output. The prompt is built on the server, so the API key never reaches the browser.
- Built with Claude Code as a learning project.

## Why I built it

I knew how to do my job, and I wanted to get better at thinking beyond it. Case-based problem-solving taught me to see a business from several angles, so I built a place for busy professionals to practise it, one case at a time.

## How the pieces fit

| Part | How it works here |
| --- | --- |
| Pages, cases, frameworks | Static files (`index.html`, `cases.json`) |
| AI scoring | `api/score.js`, a Vercel serverless function that calls Claude Opus 5.5 with your Anthropic API key |
| Voice answers | The browser's own speech recognition (Chrome, Edge, Safari) |
| AI Daily | Files in `news/`, listed in `news/index.json` |
| Attempts and progress | Saved in each visitor's own browser |

If the API key is missing or invalid, the site still works: visitors score themselves against the key points.

## Run your own copy (about 15 minutes)

1. **Get an Anthropic API key.** Sign in at https://platform.claude.com, add a little billing credit, and create an API key.
   Set a **monthly spend limit** in the Console's billing or limits settings: it is your real safety net against misuse.
2. **Create a free Vercel account** at https://vercel.com.
3. **Deploy from Terminal** (inside this folder):

   ```bash
   cd nextmove-site
   ```

   ```bash
   npx vercel login
   ```

   ```bash
   npx vercel
   ```

   Accept the defaults; name the project `nextmove-ai` to get a link like `nextmove-ai.vercel.app` (if the name is free).

   ```bash
   npx vercel env add ANTHROPIC_API_KEY production
   ```

   Paste your key when it asks. Type it only into your own Terminal, never into a chat.

   ```bash
   npx vercel --prod
   ```

   The last command prints your public link.

## Costs

Each scored answer is one Claude Opus 5.5 request: roughly 1,500 tokens in and 1,500 to 3,000 out
(about $0.04 to $0.07, or ₹3 to ₹6, at $4 / $20 per million tokens). Vercel's free plan covers the hosting.

## Updating AI Daily

1. Add a file `news/YYYY-MM-DD.json` in the same shape as the existing one.
2. Add its date to the top of the list in `news/index.json`.
3. Run `npx vercel --prod` again.

## Local preview

```bash
npm install
```

```bash
MOCK_SCORE=1 npm run dev
```

Then open http://localhost:8766. `MOCK_SCORE=1` returns a fake score so no API credit is used.
