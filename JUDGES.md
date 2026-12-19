# For the judges

**Try it:** https://lux-liwa.pages.dev (made for a phone, also works on a laptop)

**Watch it:** [one-minute video](docs/demo.mp4). The stall and people are animated. The app screens are captured from the live site. The voices are AI-generated.

You don't sell a pineapple the way you sell a shoe. Take a photo of your product, and Lux Liwa teaches you how to sell that one:

1. **The way to sell it.** A tourist has to taste a pineapple, find the right size of shoe, and trust the person selling honey. You guess first, then see why.
2. **Five words and a pitch** in English and Arabic.
3. **Practice.** The app plays a tourist, you answer by typing or speaking, and it tells you what to fix. Then you practice giving change.
4. **Live help at your stall.** A real tourist speaks, you read it in Arabic, and the phone says your reply out loud. It also works out the change.

It is for young people in Al Dhafra who want to sell at the Liwa Festival and are not used to selling in English.

## Working system

The whole product runs in a browser on an ordinary phone or laptop. We did not build or order any hardware.

| Phone | Laptop |
| --- | --- |
| ![Phone screens: how to sell a pineapple, a corrected answer about a nut allergy, and live help with a tourist](assets/coach-phone.png) | ![Laptop screen: the photo stays beside the question about how to sell honey](assets/coach-laptop.png) |

## How it works

```mermaid
flowchart TD
  A[Seller takes a photo] --> B[Phone shrinks it to 768 px]
  B --> C["/api/photo: Gemma 4 names the product"]
  C --> D[Seller corrects the name, adds price and maker]
  C --> E["/api/lesson: Gemma 4 picks the way to sell and writes words and questions"]
  E --> F[Server removes claims nobody confirmed]
  D --> G[Words and pitch]
  F --> G
  G --> H[Tourist asks, seller types or speaks]
  H --> I["/api/coach: GPT-OSS 120B checks the answer"]
  I --> J[Server blocks safety promises and invented claims]
  J --> H
  H --> K[Change sums, calculated by code]
  K --> L[Live help at the stall]
  L --> M["/api/live: Whisper turns speech into text"]
  M --> N[Gemma 4 translates and suggests a reply from the seller's facts]
  N --> O[Server swaps in 'let me check' for allergies and invented claims]
  O --> P["/api/speak: Aura-2 reads the English reply aloud"]
```

Our code does not save photos, recordings or answers. The phone remembers the last product's name and price so live help opens quickly. They go to Cloudflare Workers AI to be read, and the page forgets them when it closes.

## Run it

The live site is the quickest way to try it. To run it yourself:

```sh
python3 -m http.server 8768 -d public    # screens, sample lesson and practice questions, no AI
npx wrangler pages dev                   # adds the AI, needs a Cloudflare login with a workers.dev subdomain
node --test                              # 8 checks, no login needed
```

We tested the AI on the live site. The local AI command did not start on our laptop, because our account has no workers.dev subdomain.

| File | Job |
| --- | --- |
| `public/index.html`, `coach.css`, `coach.mjs` | The nine screens, with separate phone and laptop layouts |
| `functions/api/photo.js` | Names the product, or says there is no product |
| `functions/api/lesson.js` | Picks the way to sell, and writes the words and questions |
| `functions/api/coach.js` | Judges the seller's answer |
| `functions/api/live.js` | Live help: translates both ways and suggests an honest reply |
| `functions/api/hear.js`, `speak.js` | Speech to text, and a natural English voice |
| `functions/_ai.mjs` | Backup models, and the filter for unconfirmed claims |
| `public/lessons.mjs` | Change sums and the 15 extra questions |

## What is new, and where to see it

1. **The way of selling changes with the product.** Economists sort products by how a buyer can judge them: by looking, by trying, or only by trusting the seller (Nelson 1970; Darby and Karni 1973). We turned that into three ways to sell, and the order of the pitch changes with it. See `ways` and `pitchLines()` in `public/coach.mjs`.
2. **The lesson is about your own product and price.** A worksheet gives every student the same questions. See `functions/api/photo.js` and `lesson.js`.
3. **It teaches honest selling.** In our tests the models added claims such as "fresh" and "premium" that the seller never made. `unsupported()` in `functions/_ai.mjs` looks for these words and numbers and drops them. If a seller promises a food is safe for someone with an allergy, the code in `coach.js` rejects the answer even if the AI approves it.
4. **The code handles the money.** Prices and change come from what the seller typed. One model wrote AED 25 as "ten and twenty-five" in Arabic, so the AI never writes the price in the pitch.
5. **It keeps helping during a real sale.** Live help uses the same facts and the same honesty checks as practice. See `functions/api/live.js`.
6. **The lesson loads while you type.** It starts as soon as the photo is named, so most of the wait is hidden.

General AI chat tools can also role-play a customer. What we add is the way of selling for each product, the claim checks, and live help, in one short flow for a festival stall.

## What is real

| Part | Status |
| --- | --- |
| Photo recognition, lessons, coaching, live help | Live AI. Nothing is pre-recorded. |
| The video | The stall, people and products are drawn. The app screens are real captures, joined together and sped up. AI voices read our script: Google Gemini in English and Microsoft's Emirati voice in Arabic. |
| "Try sample dates" | A written example. The coach in it is still live AI. |
| The tourist in practice | Simulated. One question comes from the AI and two are written by us. |
| Change sums | Calculated by code and tested for every price from AED 1 to 400. |
| Speech to text | Live AI (Whisper) in Arabic, English and other languages. |
| English voice | Live AI (Aura-2). If it fails, the browser's own voice reads it. |
| Arabic and other voices | The browser's own voice, which varies by device. |
| Real user tests | See [docs/validation.md](docs/validation.md). |

## Known limits

- The word filter checks English and a fixed list of claims, so it can miss some.
- Arabic written by the AI can contain mistakes and needs a fluent reader.
- The AI runs on a Cloudflare account with a daily allowance. If it runs out, the sample lesson still opens.

ChatGPT/Codex and Claude Code helped write the code, lessons and documents.
