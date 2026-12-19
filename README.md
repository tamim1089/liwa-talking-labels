# Lux Liwa

**Take a photo of what you sell. Practice selling it before the first tourist shows up.**

Tatweer Hackathon Edition 2 · Community track · Al Dhafra

[Open the app](https://lux-liwa.pages.dev) · [70-second demo](docs/demo.mp4) · [For the judges](JUDGES.md) · [Test record](docs/validation.md)

![Phone screen: the coach corrects an unsafe answer about a nut allergy](assets/coach-phone.png)

## What it does

You have a table at the Liwa Festival and dates to sell, and you are not used to selling in English.

1. **Take a photo.** The app names the product. You correct it and add your price.
2. **Learn five words and a short pitch** in English and Arabic, and hear the English.
3. **Answer a tourist.** You type or speak, and the app tells you what to fix.
4. **Give change** at your own price.

It runs in the browser on a phone or laptop. There is nothing to install and no hardware to buy.

## Run it

```sh
python3 -m http.server 8768 -d public    # screens, sample lesson and practice questions, no AI
npx wrangler pages dev                   # adds the AI, needs a Cloudflare login with a workers.dev subdomain
node --test                              # 7 checks, no login needed
```

[JUDGES.md](JUDGES.md) has the data flow, the file list, what is new, and what is real or simulated.

## Extra practice

[15 more questions](https://lux-liwa.pages.dev/practice.html) cover guiding visitors, welcoming guests and stall sums. They work without AI.

## Earlier version

`docs/` and `diagrams/` also hold the pitch, walkthrough and diagrams from our first version, which had the practice questions only. The photo lessons came later.

The photo of dates in our screenshots and video is by [Lebron jay](https://commons.wikimedia.org/wiki/File:Bowl_of_Dates.jpg), CC BY-SA 4.0.

ChatGPT/Codex and Claude Code helped write the code, lessons and documents.
