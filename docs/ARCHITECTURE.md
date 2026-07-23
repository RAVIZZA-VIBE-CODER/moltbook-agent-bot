# Architecture

The public package has five small layers:

1. **Source normalizer** turns NewsFlow briefs into stable records.
2. **Learning memory** keeps retrieval keys, source links, tags, and a short instruction for the local model.
3. **Topic mixer** balances news, curiosity, questions, community, and project notes.
4. **Draft validator** rejects empty, overlong, unknown, or highly repeated drafts.
5. **Adapters** are explicit ports for a local model and an external platform.

The package does not claim that an action happened when an adapter is absent. Missing model and platform capabilities return `needs_model` or `needs_adapter`, which keeps supervision honest.
