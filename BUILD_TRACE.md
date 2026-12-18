# Build trace: what is judged, what we can show

## What Quackathon asks for

- Produck installed on the entrant's own harness, paired to the team.
- `/draw-theme` at kickoff to get a theme and starter workflows, `/find-workflow` later.
- `produck check` verifying each run.
- A build trace as proof. The event's own example renders it as: `harness paired claude code`, `theme drawn /draw-theme`, `checks passing 12 / 12`, `trace verified produck check`.
- A write-up on Produck usage, and the optional live URL.

## Harness: what we established on 18 December

| Check | Result |
| --- | --- |
| Codex CLI 0.179.0 installs and runs | Yes |
| Codex login without a phone | No. Stops at `auth.openai.com/add-phone` after the email code |
| Claude Code free tier | Does not exist |
| Cursor CLI installs (`cursor.com/install`, 2026.12.15) | Yes, headless, no GUI needed |
| Cursor account without a phone | Yes. Email sign-up was refused by their identity provider, GitHub sign-up worked, on the agent GitHub `instinct-agent124` |
| Cursor free tier runs a real agent prompt | Yes. `agent -p --trust "Reply with exactly: CLI-OK"` returned `CLI-OK` in 4.5 s |
| Produck plugin marketplace adds to Cursor CLI | Yes. `agent plugin marketplace add github.com/tryproduck/produck-skills` returned "Added marketplace produck (1 plugin)" |
| Produck README documents the plugin for | Claude Code and Codex only. Cursor is documented for skills plus MCP, not the plugin |
| Event accepts a non-Claude/Codex harness | Unknown. The trace prints the harness name, and the brief says "BYO Your Claude Code or Codex" |

## Produck account gate (18 December)

The Produck app at tryproduck.com/app answers a GitHub sign-in with "Produck accounts are set up by our team. Request a demo." There is no self-serve signup, so no MCP token and no pairing until they provision an account. For this event that arrives with acceptance; their schedule says acceptances go out by 28 December. A one-line request for early provisioning went from the agent mailbox (nbcist@mail.instinct.com) to contact@tryproduck.com on 18 December and was delivered.

## Where that leaves the trace

Cursor is a real, working, free, no-phone harness, and Produck's marketplace installs on it even though their README only documents the plugin for the other two. That is a genuine route, not a guess.

What is still unproven is the part that matters to the judges: whether pairing from Cursor records a harness the trace will show, and whether a submission on it is accepted under a brief that names Claude Code or Codex. Until that is tested, the trace column stays empty.

## If pairing works on Cursor

1. Sign in at hack.produck.dev with the agent GitHub, form the team.
2. Pair the plugin, record the exact harness string the trace shows.
3. `/draw-theme` at kickoff 29 Dec 20:00 IST.
4. `produck check` against this repo, keep the output verbatim.
5. Say plainly in the write-up which harness produced the trace.

## Repo state

| Item | State |
| --- | --- |
| Repo skeleton and working app | Done, `app/index.html` |
| Demo capture rig | Done, `capture/` |
| Harness on the agent machine | Cursor CLI, signed in as nbcist@mail.instinct.com |
| Produck marketplace added | Done |
| Produck plugin paired to team | Not yet |
| Theme drawn | Not started, happens at kickoff |
| `produck check` runs | None |

## Built for reuse: the Network prize

Quackathon pays AirPods (about Rs 13,000) to the team whose captured workflows other teams reuse most. That is decided by behaviour, not by a form, so the build has to be shaped for reuse from the first commit rather than retrofitted.

What gets published to the Produck Network, and why another team would take it:

1. **Timed drill generator.** Steps: read a syllabus or question paper, extract topics, generate a question bank with answers, build a spaced-repetition queue, render a timed session. Any team building anything exam-shaped needs this, which is the point: it is the least specific, most reusable workflow we can capture.
2. **Answer grading with a rubric.** Steps: take a free-recall answer, score it against a rubric, produce the miss list. Reusable by any team building a tutor, a quiz or an interview drill.
3. **Static one-file app with a capture rig.** Steps: single HTML app, deterministic states via a URL parameter, headless Chrome frames, ffmpeg encode. Reusable by every team that has to shoot a demo video in 24 hours, which is every team.

Why a stranger takes them: each one ends in a demoable artefact in under an hour, and none depends on our content, our accounts or our theme.

What to record here when it is real: the workflow names published, the date, and one line each on the problem it solves for someone else. Nothing goes in this section before it is actually published.
