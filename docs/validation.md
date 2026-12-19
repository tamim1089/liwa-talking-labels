# Validation

## Browser verification

Automated Chromium checks passed on 15 December 2026. They covered initial load, entering a wrong answer and retrying, solving all three scenarios, progress tracking, Arabic right-to-left layout at 390 pixels, and preserving quiz state on a language switch. Audio output and physical devices were outside this browser check.

A second run on 19 December 2026 covered the 15-question version in Chrome at 390 and 1440 pixels. It finished all three lessons, reloaded part-way and kept progress and language, cleared progress with "Start over", and recovered from damaged saved data. `node --test` checked every question and the arithmetic in 2,000 generated stall rounds. Audio output, physical devices, and the new Arabic wording still need a person to check them.

## Participant evidence

Status: pending. This sheet is for two real, consenting participants. Record only anonymous participant identifiers and observations. Each participant should open a scenario, submit an answer, and explain what the feedback taught them. Capture whether they succeeded unaided and the exact point where they needed help.

| Participant | Scenario and language | Completed unaided? | Observation | Change made |
| --- | --- | --- | --- | --- |
| P1 | Pending | Pending | Pending | Pending |
| P2 | Pending | Pending | Pending | Pending |
