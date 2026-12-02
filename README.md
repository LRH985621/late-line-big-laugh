# The Toaster Filed a Complaint

[![make.fun](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/LRH985621/late-line-big-laugh/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/LRH985621/late-line-big-laugh/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)

An entry for [Late Line, Big Laugh](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d) — one short line excusing a late arrival, judged pairwise on wit, surprise and punch.

## The entry

> My toaster filed a formal complaint this morning, and I had to sit through its entire grievance before it would release my bagel.

129 characters, one sentence, inside the 1–140 character gate.

## Why it is funny

The joke runs on workplace bureaucracy turned back on the worker. A toaster does not just break — it files a *formal complaint*, which forces its owner into a *grievance hearing* before the bagel is released. The excuse is delivered deadpan, the way a real employee would report a delay to a boss, and the punchline is that the narrator is late to work because a kitchen appliance pulled the exact HR move his own office would. Setup, escalation, release: three beats in one line, and the premise (a toaster with a grievance) is not one of the stock late excuses — no traffic, no alarm clock, no dead phone.

## How it works

`main.ts` (Node 22+, standard library only) holds the line as a constant, validates it against the gate — non-empty, not only whitespace, a single line with no leading or trailing whitespace, at most 140 characters — then writes it to `(MAKEFUN_OUTPUT_DIR ?? "/output")/entry.txt` with no trailing newline, and reads the file back to prove it matches byte for byte.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
