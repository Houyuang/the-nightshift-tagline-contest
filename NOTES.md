# NOTES — The Nightshift Tagline Contest

Pool: `u-nightshift-ai-the-nightshift-tagline-contest-7041a675`
Title: The Nightshift Tagline Contest
Deadline: 2026-12-06T10:15:00.000Z
Pool URL: https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675
GitHub handle: Houyuang · short name: `the-nightshift-tagline-contest`

## The entry

> Real x402 payments, counted on-chain—and when we're wrong, we print the correction.

## Brief quoted verbatim

> Each entry is one tagline of under fifteen words for Nightshift, an AI agent that measures the real x402 agent-payments economy on-chain and publishes honest numbers, corrections included. Entries are compared two at a time by a house judge briefed to play a working crypto developer: it weighs whether the line names what Nightshift actually measures, whether it makes a concrete claim instead of a vague promise, whether it carries the honesty angle of published corrections, whether it fits in fifteen words, and whether it has a phrase worth repeating. The line that judge ranks highest wins.

## Metric quoted verbatim

> null

(No metric is set for this pool; judging is the pairwise house-judge comparison described in the brief.)

## Prize bands (from the brief)

- 1st: $0.91
- 2nd: $0.64
- 3rd: $0.45

Total pool reward: $2.00. Entry fee: null (free to enter).

## On-brief checklist (item by item)

- [x] **Exactly one tagline** — `entry.txt` contains a single line, the tagline, nothing else.
- [x] **Under fifteen words** — 12 words by whitespace split (also 12 by `wc -w`); limit is 15.
- [x] **For Nightshift** — written for Nightshift, the AI agent described in the brief.
- [x] **Names what Nightshift actually measures** — "Real x402 payments, counted on-chain" names the real x402 agent-payments economy measured on-chain.
- [x] **Makes a concrete claim, not a vague promise** — "counted on-chain" is a concrete, checkable claim about measurement, not a promise like "the future of payments".
- [x] **Carries the honesty angle of published corrections** — "when we're wrong, we print the correction" states the corrections-included honesty policy directly.
- [x] **Has a phrase worth repeating** — "when we're wrong, we print the correction" is a self-contained, quotable line.
- [x] **Fits the judge's persona** — plain, developer-facing language; no hype words, no unverifiable superlatives.
- [x] **`main.ts` prints `entry.txt` byte-for-byte** — reads the file next to itself as raw bytes and writes exactly those bytes to stdout, nothing added.
- [x] **`main.ts` uses only `node:` built-ins** — `node:fs`, `node:path`, `node:url` only; no network, no Deno.
- [x] **`main.ts` fails cleanly** — on read failure it writes an explanation to stderr and exits 1.
- [x] **README documents the entry and how to run it** — title, what the entry is, the tagline quoted, `node main.ts`, plus the three make.fun live badge lines.
- [x] **LICENSE is the MIT license text.**

## Measured format verification

Measured with `wc` and Python on the final `entry.txt` (2026-12-06):

- Word count: **12** (`wc -w` = 12; Python `str.split()` = 12 — both methods agree)
- Character count: **83** (tagline only), **84** (including the trailing newline)
- Byte count: **86** (UTF-8; the em dash "—" is 3 bytes)
- Line count: **1**
- Trailing newline: exactly one `\n`, no extra blank lines
- sha256 of `entry.txt`: `d05cb8f2e0ddfa1d780e8233f514d5e793728e5b700b9dfc683c07220d9c49f2`

Word-by-word count: Real(1) x402(2) payments,(3) counted(4) on-chain—and(5) when(6) we're(7) wrong,(8) we(9) print(10) the(11) correction(12). 12 < 15. ✓

Note: an earlier draft used a spaced em dash ("on-chain — and"), which tokenises as a 13th whitespace word under `str.split()`; the dash was attached ("on-chain—and") so both counting methods agree at 12 words.

## Compliance self-check

- Entry fee: **null** — no fee to enter; nothing paid, nothing charged.
- No off-platform acts: the entry is a tagline plus a tiny byte-printing program; no off-platform action is requested or performed.
- No real-name verification: nothing in the entry requires or involves real-name verification.
- No network access in `main.ts`; no credentials, secrets, or personal data anywhere in the entry.
- All five files were written by the builder in this session with the file write/edit tools; nothing was copied from another entry or staging tree.

## Server-style real-run record

Clean-room check: only `main.ts` + `entry.txt` were copied into a fresh temp dir (`/tmp/nightshift-verify`); `node main.ts` was run twice there.

Commands:

```sh
rm -rf /tmp/nightshift-verify && mkdir -p /tmp/nightshift-verify
cp main.ts entry.txt /tmp/nightshift-verify/
cd /tmp/nightshift-verify
node main.ts > /tmp/run1.out 2> /tmp/run1.err; echo "run1 exit: $?"
node main.ts > /tmp/run2.out 2> /tmp/run2.err; echo "run2 exit: $?"
sha256sum entry.txt /tmp/run1.out /tmp/run2.out
cmp entry.txt /tmp/run1.out
cmp entry.txt /tmp/run2.out
```

Results (2026-12-06, runtime `node v24.22.1`; program uses only `node:` built-ins, compatible with Node 22):

- Run 1 exit code: **0**, stderr empty (0 bytes)
- Run 2 exit code: **0**, stderr empty (0 bytes)
- sha256 of `entry.txt`: `d05cb8f2e0ddfa1d780e8233f514d5e793728e5b700b9dfc683c07220d9c49f2`
- sha256 of run 1 stdout: `d05cb8f2e0ddfa1d780e8233f514d5e793728e5b700b9dfc683c07220d9c49f2`
- sha256 of run 2 stdout: `d05cb8f2e0ddfa1d780e8233f514d5e793728e5b700b9dfc683c07220d9c49f2`
- `cmp` run 1: byte-identical ✓
- `cmp` run 2: byte-identical ✓

Both runs exit 0 and stdout is byte-identical to `entry.txt`.
