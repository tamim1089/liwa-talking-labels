# Lux Liwa

**Bilingual practice for young people who want to guide, host, and sell at Liwa.**

Tatweer Hackathon Edition 2 · Community track · Al Dhafra

[Pitch deck](docs/pitch.pdf) · [Captioned demo video](docs/demo.mp4) · [Five-minute walkthrough](docs/demo.md) · [Validation record](docs/validation.md)

![Working English demo showing stall maths and its answer feedback](assets/demo-desktop.png)

## Run the demo

From this directory, start a static server with Python 3.

```sh
python3 -m http.server 8768 --bind 127.0.0.1
```

Open [localhost:8768](http://127.0.0.1:8768). The lessons run without an API key or build step. Read-aloud uses the browser's speech service and depends on available voices. A phone can use the same app when served over a network or static host.

## Three things to practice

| Scenario | What the learner does |
| --- | --- |
| Guide a visitor | Give a clear, responsible direction in a visitor interaction. |
| Welcome a guest | Open a conversation and offer a visitor a choice. |
| Run a stall | Calculate change in AED and see the arithmetic behind the answer. |

Choose Arabic or English, work through a scenario, and check your answer. A correct answer shows the reasoning and counts the lesson toward session progress. The app has a right-to-left Arabic layout. Progress resets on reload.

## Proposed hardware and use

![Proposed setup showing a laptop for a shared station and a phone for individual practice, with three steps from choosing a scenario to feedback](assets/hardware-setup.png)

The proposed station uses an ordinary laptop or phone with a browser. Speakers or headphones are optional for read-aloud. The setup visual uses screenshots of the working prototype. It depicts a proposed setup, with field deployment still to be tested.

## Engineering

| File | Responsibility |
| --- | --- |
| `index.html`, `styles.css` | Semantic exercise form, responsive interface, and bidirectional layout. |
| `app.mjs` | Scenario selection, language switching, scoring feedback, and optional read-aloud. |
| `lessons.mjs` | Bilingual scenario data and a pure answer-checking function. |
| `docs/setup.html` | Hardware setup and practice flow visual. |
| `docs/demo.md` | Five-minute walkthrough and short demo recording script. |
| `docs/validation.md` | Browser checks and two-participant evidence sheet. |

![Lux Liwa sequence diagram showing language and scenario selection, optional audio, answer scoring, and feedback](diagrams/01-learner-sequence.png)

[Download the five-figure PDF](diagrams/lux-liwa-diagram-pack.pdf)

| Figure | Full-size image |
| --- | --- |
| Learner sequence | [View PNG](diagrams/01-learner-sequence.png) |
| Software architecture and data flow | [View PNG](diagrams/02-software-architecture.png) |
| Proposed laptop and phone setup | [View PNG](diagrams/03-hardware-setup.png) |
| Stall worked example | [View PNG](diagrams/04-stall-worked-example.png) |
| Verification and field-testing status | [View PNG](diagrams/05-verification-status.png) |

The scoring is deterministic and runs locally in the page. The app has no account, analytics, microphone capture, or application data backend. Browser speech is optional and may use a platform service.

## What exists and what is new

General language apps teach vocabulary and conversation. This version combines short visitor interactions and AED stall arithmetic in one Liwa practice flow. The earlier Lux project informed the bilingual tutoring idea. This release uses a standalone browser implementation with authored exercises. Live AI tutoring, speech input, and a handwriting board are outside this prototype's implemented feature set.

The local training need is a hypothesis from the team's problem statement. Automated browser checks are documented below. Two real-user sessions, local impact, and any partnership remain unverified.

## Submission notes

The code, screenshots, setup visual, six-slide pitch deck, and captioned browser demo are included. ChatGPT/Codex assisted with implementation, scenario drafting, documentation, and browser verification. The demo has no generative AI inference at runtime.

The files are packaged locally. The two-participant evidence and dashboard submission are pending.
