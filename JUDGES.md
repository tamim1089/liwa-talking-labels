# For the judges

**Try it:** https://lux-liwa.pages.dev (made for a phone, also works on a laptop)

**Watch it:** [70-second demo](docs/demo.mp4), filmed on the live site

Take a photo of something you could sell. Lux Liwa names it, teaches you five words and a short pitch in English and Arabic, then plays a tourist who asks you questions. You answer in your own words and it tells you what to fix. Last, you practice giving change at your own price.

It is for young people in Al Dhafra who want to sell at the Liwa Festival and are not used to selling in English.

## Working system

The whole product runs in a browser on an ordinary phone or laptop. We did not build or order any hardware.

| Phone | Laptop |
| --- | --- |
| ![Phone screen: the coach corrects an unsafe answer about a nut allergy](assets/coach-phone.png) | ![Laptop screen: the photo stays beside the lesson](assets/coach-laptop.png) |

## How it works

```mermaid
flowchart TD
  A[Seller takes a photo] --> B[Phone shrinks it to 768 px]
  B --> C["/api/photo: Gemma 4 names the product"]
  C --> D[Seller corrects the name, adds price and maker]
  C --> E["/api/lesson: Gemma 4 writes words and questions"]
  E --> F[Server removes claims nobody confirmed]
  D --> G[Words and pitch]
  F --> G
  G --> H[Tourist asks, seller types or speaks]
  H --> I["/api/coach: GPT-OSS 120B checks the answer"]
  I --> J[Server blocks safety promises and invented claims]
  J --> H
  H --> K[Change sums, calculated by code]
```

Our code does not save photos or answers. They go to Cloudflare Workers AI to be read, and the page forgets them when it closes.

## Run it

The live site is the quickest way to try it. To run it yourself:

```sh
python3 -m http.server 8768 -d public    # screens, sample lesson and practice questions, no AI
npx wrangler pages dev                   # adds the AI, needs a Cloudflare login with a workers.dev subdomain
node --test                              # 7 checks, no login needed
```

We tested the AI on the live site. The local AI command did not start on our laptop, because our account has no workers.dev subdomain.

| File | Job |
| --- | --- |
| `public/index.html`, `coach.css`, `coach.mjs` | The seven screens, with separate phone and laptop layouts |
| `functions/api/photo.js` | Names the product, or says there is no product |
| `functions/api/lesson.js` | Writes the words and questions |
| `functions/api/coach.js` | Judges the seller's answer |
| `functions/_ai.mjs` | Backup models, and the filter for unconfirmed claims |
| `public/lessons.mjs` | Change sums and the 15 extra questions |

## What is new, and where to see it

1. **The lesson is about your own product and price.** A worksheet gives every student the same questions. See `functions/api/photo.js` and `lesson.js`.
2. **It teaches honest selling.** In our tests the models added claims such as "fresh" and "premium" that the seller never made. `unsupported()` in `functions/_ai.mjs` looks for these words and numbers and drops them. If a seller promises a food is safe for someone with an allergy, the code in `coach.js` rejects the answer even if the AI approves it.
3. **The code handles the money.** Prices and change come from what the seller typed. One model wrote AED 25 as "ten and twenty-five" in Arabic, so the AI never writes the price in the pitch.
4. **The lesson loads while you type.** It starts as soon as the photo is named, so most of the wait is hidden.

General AI chat tools can also role-play a customer. What we add is the photo, the Arabic and English pairing, the claim checks and the change practice in one short flow for a festival stall.

## What is real

| Part | Status |
| --- | --- |
| Photo recognition, lessons, coaching | Live AI. Nothing is pre-recorded. |
| "Try sample dates" | A written example. The coach in it is still live AI. |
| The tourist | Simulated. One question comes from the AI and two are written by us. |
| Change sums | Calculated by code and tested for every price from AED 1 to 400. |
| Speech | Uses the browser's own voice and microphone features, which vary by device. |
| Real user tests | See [docs/validation.md](docs/validation.md). |

## Known limits

- The word filter checks English and a fixed list of claims, so it can miss some.
- Arabic written by the AI can contain mistakes and needs a fluent reader.
- The AI runs on a Cloudflare account with a daily allowance. If it runs out, the sample lesson still opens.

ChatGPT/Codex and Claude Code helped write the code, lessons and documents.
