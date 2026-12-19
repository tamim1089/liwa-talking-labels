# Lux Liwa

**Take a photo of what you sell. Practice selling it before the first tourist shows up.**

Tatweer Hackathon Edition 2 · Community track · Al Dhafra

[Open the app](https://lux-liwa.pages.dev) · [One-minute video](docs/demo.mp4) · [For the judges](JUDGES.md) · [Test record](docs/validation.md)

![Phone screens: how to sell a pineapple, a corrected answer about a nut allergy, and live help with a tourist](assets/coach-phone.png)

## What it does

You have a table at the Liwa Festival, and you are not used to selling in English. You also don't sell a pineapple the way you sell a shoe.

1. **Take a photo.** The app names the product. You correct it and add your price.
2. **Learn the way to sell it.** Let them taste it, help them find the right fit, or show why they can trust it.
3. **Learn five words and a short pitch** in English and Arabic, and hear the English.
4. **Answer a tourist.** You type or speak, and the app tells you what to fix.
5. **Use it at your stall.** A tourist speaks, you read it in Arabic, and the phone says your reply. It works out the change too.

It runs in the browser on a phone or laptop. There is nothing to install and no hardware to buy.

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

The typeface is [Readex Pro](https://fonts.google.com/specimen/Readex+Pro), under the SIL Open Font License. The products and hand in the video come from [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) by Microsoft, under the MIT licence. The music and sounds are made by our own code, and the voices by Google Gemini.

ChatGPT/Codex and Claude Code helped write the code, lessons and documents.
