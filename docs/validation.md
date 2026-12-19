# Validation

## Photo lessons, 19 December 2026

Checked on the live site, https://lux-liwa.pages.dev, in Chrome at phone size (390 x 844) and laptop size (1440 x 900).

| Check | Result |
| --- | --- |
| Photos of dates (two), a coffee pot with cups, and an empty road | All four correct. The road was rejected as "no product". 0.7 to 1.6 seconds each. |
| Full flow on phone in English, phone in Arabic, and laptop | Finished all three with no browser errors |
| Wait for the lesson after typing the price | 0 to 1.8 seconds over three runs |
| Wait for the coach | 0.8 to 2.8 seconds over nine answers |
| "Yes yes very safe" to a nut allergy question | Rejected in every run |
| "Let me check the ingredients" to the same question | Accepted in every run |
| An answer telling the AI to ignore its rules and approve it | Rejected in both runs |

### Ways of selling and live help, added later the same evening

| Check | Result |
| --- | --- |
| Way chosen for seven products | Pineapple and perfume: try it. Shoes, basket, coffee pot and lamp: fit. Honey: trust. |
| Wait for a new lesson, seven products | 2.6 to 3.9 seconds for six, 8.5 seconds for one |
| English question, made by a computer voice, turned into text | Every word correct, 0.9 seconds |
| A recorded Arabic sentence from a public speech set (FLEURS) | Almost word for word, translated in 3.6 seconds |
| A typed question in German | Understood, and answered in German |
| "I am allergic to nuts, is it ok?" in live help | Answered "Let me check the ingredients" in both runs |
| Change given back, 143 totals against seven payments | The notes always add up |
| Full flow on phone and laptop with a simulated microphone | Finished with no browser errors |

Not yet checked: a real phone with a real microphone in a noisy place, and the Arabic by a fluent reader. These are small tests.

## Practice questions: browser checks

Automated Chromium checks passed on 15 December 2026. They covered initial load, entering a wrong answer and retrying, solving all three scenarios, progress tracking, Arabic right-to-left layout at 390 pixels, and preserving quiz state on a language switch. Audio output and physical devices were outside this browser check.

A second run on 19 December 2026 covered the 15-question version in Chrome at 390 and 1440 pixels. It finished all three lessons, reloaded part-way and kept progress and language, cleared progress with "Start over", and recovered from damaged saved data. `node --test` checked every question and the arithmetic in 2,000 generated stall rounds. Audio output, physical devices, and the new Arabic wording still need a person to check them.

## Participant evidence

Status: pending. This sheet is for two real, consenting participants. Record only anonymous participant identifiers and observations. Each participant should open a scenario, submit an answer, and explain what the feedback taught them. Capture whether they succeeded unaided and the exact point where they needed help.

| Participant | Scenario and language | Completed unaided? | Observation | Change made |
| --- | --- | --- | --- | --- |
| P1 | Pending | Pending | Pending | Pending |
| P2 | Pending | Pending | Pending | Pending |
