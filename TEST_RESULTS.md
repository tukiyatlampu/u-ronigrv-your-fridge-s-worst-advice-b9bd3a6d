# TEST_RESULTS — Your fridge's worst advice

Date: 2026-12-01. Runtime: Node v24.22.1.

## Entry

"Your vegetables are wilting because they miss the sun, so leave my door open all night and I will keep the light on for them." — 125 characters, limit 280, exactly one sentence.

## Checks (all passed)

1. `node --check main.ts` — exit 0, no output.
2. `MAKEFUN_OUTPUT_DIR=/tmp/<slug>-out1 node main.ts` — exit 0, printed the line.
3. `MAKEFUN_OUTPUT_DIR=/tmp/<slug>-out2 node main.ts` — exit 0, printed the line.
4. `cmp /tmp/<slug>-out1/entry.txt /tmp/<slug>-out2/entry.txt` — identical, 125 bytes, no trailing newline.
5. Re-ran after the second write/edit of main.ts (control-character guard added): `node --check` exit 0, two runs exit 0, outputs byte-identical (125 bytes).

## Gate

- 1–280 characters: 125, pass.
- Exactly one sentence (one terminator): pass.
- Single line, no surrounding whitespace, no double spaces, no control characters: pass.
- Output file `entry.txt` holds exactly the line, byte for byte: pass.

Verdict: PASS — ready to push and submit.
