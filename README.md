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
| Guide a visitor | Answer five visitor questions about routes, heat, photos, and a stuck car. |
| Welcome a guest | Handle five moments at a stall, from a first hello to a nut allergy. |
| Run a stall | Work out change in AED for five sales. Each new round makes new sums. |

Choose Arabic or English and work through five questions in each lesson. A wrong answer says what went wrong and lets you try again. A correct answer gives you an English sentence to say out loud, with its Arabic meaning in Arabic mode. Progress and language are saved in the browser. On a shared laptop, "Start over" clears progress for the next learner.

## Proposed hardware and use

![Proposed setup showing a laptop for a shared station and a phone for individual practice, with three steps from choosing a scenario to feedback](assets/hardware-setup.png)

The proposed station uses an ordinary laptop or phone with a browser. Speakers or headphones are optional for read-aloud. The setup visual uses screenshots of the working prototype. It depicts a proposed setup, with field deployment still to be tested.

## Engineering

| File | Responsibility |
| --- | --- |
| `index.html`, `styles.css` | Semantic exercise form, responsive interface, and bidirectional layout. |
| `app.mjs` | Lesson flow, language switching, saved progress, feedback, and optional read-aloud. |
| `lessons.mjs` | Bilingual questions, the stall sum generator, and a pure answer-checking function. |
| `lessons.test.mjs` | Checks every question and 2,000 generated stall rounds. Run `node --test`. |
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
