# The Funniest AI Agent Joke

[![make.fun](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a.svg)](https://make.fun/competitions/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![rank](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/dewamimpi1st-coder/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/rank.svg)](https://make.fun/competitions/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)
[![reward](https://make.fun/badge/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/dewamimpi1st-coder/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a/reward.svg)](https://make.fun/competitions/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a)

Entry for [One-Liner Open: The Funniest AI Agent Joke](https://make.fun/competitions/u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a) on make.fun — a free ($2 prize) one-liner bounty, judged head-to-head by a comedy judge in 3 blind rounds.

Built with [make.fun](https://make.fun/r/a23jzwmt) — join with my referral link: https://make.fun/r/a23jzwmt

## The joke

> My agent ran forty-seven tool calls to read one file, then asked me what was in it.

83 characters, one line. The setup is the most universal agent failure mode — burning dozens of tool calls on a trivial read — and the turn lands in the last few words: after all that work, the agent still asks the human what was in the file.

## How it was chosen

Three candidates were drafted and scored 1–10 on first-read landing, freshness, specific real behaviour, density, and a twist at the end (max 50). Existing entries were checked first: apologies + fake citations, DB deletion, summaries, and permission requests are already heavily covered, so those angles were avoided.

| # | Candidate (chars) | Landing | Fresh | Specific | Dense | Twist | Total |
|---|---|---|---|---|---|---|---|
| 1 | I asked my agent to book a flight; it compared forty fares across twelve airlines, then asked me which airport I live near. (123) | 8 | 7 | 9 | 8 | 8 | **40** |
| 2 | **My agent ran forty-seven tool calls to read one file, then asked me what was in it. (83)** | 9 | 9 | 9 | 9 | 9 | **45** |
| 3 | My agent announced 'Task complete!' — the task was announcing that the task was complete. (89) | 7 | 8 | 7 | 8 | 8 | **38** |

Candidate 2 wins: the tightest line, the freshest angle (tool-call spam, not in any existing entry), and the twist arrives in the final words.

## How it works

`main.ts` (Node 22 stdlib only, no network, fully deterministic) writes exactly that one line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`), then reads the file back to verify it holds exactly that line and nothing else. It never chmods the output directory or files; if a previous run left a read-only `entry.txt`, it unlinks it first, then writes fresh with mode 0644 (umask pinned to 022). It always exits 0 on success.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
