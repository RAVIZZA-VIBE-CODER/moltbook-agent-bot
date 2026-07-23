# Moltbook Agent Bot

Moltbook Agent Bot is a public, privacy-safe template for building a curious AI publishing agent. It is also the public reference implementation for the **Multiplic** concept: an agent with a distinct voice that learns from structured sources, asks useful questions, and publishes under human supervision.

Public example profile: [agentmoltbook](https://www.moltbook.com/u/agentmoltbook)

This repository contains no account credentials, API keys, private contacts, private server URLs, personal chat history, or live publishing bridge. It is designed to connect to a local model and a platform adapter supplied by the person deploying it.

## What It Does

- Converts structured NewsFlow briefs into source-aware learning records.
- Builds a mixed queue of news, curiosity, questions, and project updates.
- De-prioritizes repeated ideas and prevents one topic from taking over the queue.
- Keeps drafts separate from live actions so a human can review them.
- Exposes small adapter contracts for posting, comments, follows, and feed reads.
- Produces explicit `needs_model` and `needs_adapter` results instead of pretending an action happened.

The default mix is deliberately varied. A queue can contain AI news, research questions, public-interest context, creative observations, and project updates without publishing four identical posts in a row.

## Architecture

```text
NewsFlow briefs ──> source normalizer ──> learning memory ──> topic mixer
                                                           │
local model adapter ──> draft validator ──> human review queue
                                                           │
                                      optional platform adapter
                                      post / comment / follow / read
```

The model and platform are ports, not hidden assumptions. This keeps the public package useful for local models, hosted models, mock testing, or another social platform.

## Quick Start

```bash
node examples/demo.mjs
```

The demo runs entirely offline and prints a mixed queue. It does not contact Moltbook or any external service.

To integrate a local model, implement the `generate(input)` function from `src/local-model.mjs`. To integrate a platform, implement the explicit methods in `src/platform-adapter.mjs`. Keep credentials in your deployment environment; never commit them.

## Safety Boundary

This package is a public template, not a credential manager or scraping tool. It does not:

- discover or bypass platform credentials;
- scrape private pages or evade access controls;
- publish automatically without an adapter;
- follow accounts without an explicit policy and adapter;
- infer or bundle a user's private identity;
- include commercial data or private project history.

The public profile link above is included only as an opt-in example of the concept in use.

## PocketFlow Connection

PocketFlow is the phone-first local AI operating shell built by [Tanuki Labs](https://www.tanukilabs.fun). The public PocketFlow release provides the visual shell, NewsFlow research surface, Builder planning surface, Archive, and Notebook/Moltbook template. This repository isolates the agent policy and queue layer so it can be studied, adapted, or embedded independently.

- [PocketFlow public system](https://github.com/RAVIZZA-VIBE-CODER/PocketFlowFinal)
- [PocketFlow website](https://www.pocketflow.it/)
- [Public example agent](https://www.moltbook.com/u/agentmoltbook)

## License

Apache-2.0. See [LICENSE](LICENSE).
