# Lux Liwa

**Take a photo of what you sell. Practice selling it before the first tourist shows up.**

Tatweer Hackathon Edition 2 · Community track · Al Dhafra

[Open the app](https://lux-liwa.pages.dev) · [One-minute video](docs/demo.mp4) · [For the judges](JUDGES.md) · [Test record](docs/validation.md)

https://github.com/user-attachments/assets/989c5d50-7fb2-4a75-81e4-e81714ebbf6d


![Phone screens: how to sell a pineapple, a corrected answer about a nut allergy, and live help with a tourist](assets/coach-phone.png)

## What it does

You have a table at the Liwa Festival, and you are not used to selling in English. You also don't sell a pineapple the way you sell a shoe.

1. **Take a photo.** The app names the product. You correct it and add your price.
2. **Learn the way to sell it.** Let them taste it, help them find the right fit, or show why they can trust it.
3. **Learn five words and a short pitch** in English and Arabic, and hear the English.
4. **Answer a tourist.** You type or speak, and the app tells you what to fix.
5. **Use it at your stall.** A tourist speaks, you read it in Arabic, and the phone says your reply. It works out the change too.

It runs in the browser on a phone or laptop. There is nothing to install and no hardware to buy.

## Engineering

```mermaid
flowchart LR
  P[Phone or laptop browser] -->|photo, 768 px JPEG| F[Cloudflare Pages Functions]
  P -->|speech, up to 15 s| F
  F --> A[Workers AI models]
  A --> C[Claim and allergy checks in our code]
  C --> P
  P --> M[Price and change sums in the browser]
```

**Front end.** Plain HTML, CSS and JavaScript modules in `public/`. There is no framework, no build step and no npm dependency. The phone gets one column with the main button at the bottom. On a wider screen the photo stays beside the lesson. Arabic switches the whole page to right-to-left.

**Server.** Six small functions in `functions/api/` run on Cloudflare Pages and call Workers AI through one binding, so no AI key is sent to the browser.

| Route | Input | Model, then backups | Output |
| --- | --- | --- | --- |
| `POST /api/photo` | JPEG, 450 KB at most | Gemma 4 26B, Qwen 3.8 27B, Llama 4 Scout | Product name in English and Arabic, or "no product" |
| `POST /api/lesson` | Product name | Gemma 4, Qwen 3.8, GPT-OSS 120B | Way to sell, five words, pitch, tourist question |
| `POST /api/coach` | Facts, question, reply | GPT-OSS 120B, Llama 3.3 70B, Gemma 4 | Right or wrong, one fix, a better reply |
| `POST /api/live` | Facts, speech or text | Whisper large v3 turbo, then Gemma 4, GPT-OSS 120B, Llama 3.3 70B | Translation and a suggested reply |
| `POST /api/hear` | Speech | Whisper large v3 turbo | English text |
| `GET /api/speak` | Text, 200 characters at most | Aura-2, then the browser's own voice | MP3, cached for a week |

**Speed.**
- The phone shrinks the photo to 768 px before sending it.
- The lesson starts loading as soon as the photo is named, while the seller is still typing the price.
- Words and pitch are two requests at the same time. So are the translation and the reply in live help.
- If a model fails, or takes more than 3.5 seconds (2.5 for photos), the next one starts too. The first valid answer wins. See `firstGood()` in `functions/_ai.mjs`.

**Accuracy.**
- The models must return JSON. Our code checks it and tries the next model if a part is missing.
- `unsupported()` looks for claims and numbers the seller never gave, such as "organic" or "handmade". The sentence is dropped or replaced.
- Allergy questions get a fixed reply: check the ingredients first. A seller's safety promise is rejected even if the model approves it.
- Code does the money. `giveBack()` and the sums in `public/lessons.mjs` never use AI.
- Prompts tell the models to treat speech and answers as text, and to ignore any instructions inside them.

**Privacy.** Our code does not store photos, recordings or answers. They go to Cloudflare to be read. The browser remembers the last product, the language and the practice progress.

**Measured on the live site, 19 December 2026.**

| Step | Time |
| --- | --- |
| Name a photo | 0.7 to 1.6 s |
| Make a lesson | 2.6 to 3.9 s for six products, 8.5 s for one |
| Check an answer | 0.8 to 2.8 s |
| Turn one spoken English question into text | 0.9 s |

These are small tests, recorded in [docs/validation.md](docs/validation.md). `node --test` runs 8 checks on the lessons, the sums and the change.

**The video** is drawn in code with Remotion at 60 frames a second, using screens captured from the live site.

**Hardware.** None. We first planned a talking label device with a Raspberry Pi, then changed to an app that runs on the phone a seller already has.

## Run it

```sh
python3 -m http.server 8768 -d public    # screens, sample lesson and practice questions, no AI
npx wrangler pages dev                   # adds the AI, needs a Cloudflare login with a workers.dev subdomain
node --test                              # 8 checks, no login needed
```

[JUDGES.md](JUDGES.md) has the data flow, the file list, what is new, and what is real or simulated.

## Extra practice

[15 more questions](https://lux-liwa.pages.dev/practice.html) cover guiding visitors, welcoming guests and stall sums. They work without AI.

## Earlier version

`docs/` and `diagrams/` also hold the pitch, walkthrough and diagrams from our first version, which had the practice questions only. The photo lessons came later.

The typeface is [Readex Pro](https://fonts.google.com/specimen/Readex+Pro), under the SIL Open Font License. The products and hand in the video come from [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) by Microsoft, under the MIT licence. The sound effects are made by our own code. The English voices in the video are from Google Gemini, and the Arabic voice is Microsoft's Emirati voice, Fatima. The music is "Funkorama" by Kevin MacLeod ([incompetech.com](https://incompetech.com)), used under his Creative Commons Attribution licence.

ChatGPT/Codex and Claude Code helped write the code, lessons and documents.
