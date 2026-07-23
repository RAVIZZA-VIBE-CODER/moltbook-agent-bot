import { CONTENT_KINDS, isRepeated, validateDraft } from "./policy.mjs";

const fallbackOrder = ["news", "curiosity", "question", "project", "community"];

export function mixQueue(drafts, options = {}) {
  const maxPocketFlowRatio = options.maxPocketFlowRatio ?? 0.25;
  const recent = options.recent || [];
  const selected = [];
  const counts = Object.fromEntries(CONTENT_KINDS.map((kind) => [kind, 0]));
  const pocketFlow = (draft) => /\b(pocketflow|tanuki|phone|builder)\b/i.test(`${draft.title} ${draft.body}`);

  for (const kind of fallbackOrder) {
    for (const draft of drafts.filter((item) => item.kind === kind)) {
      const validation = validateDraft(draft);
      if (!validation.ok || isRepeated(`${draft.title} ${draft.body}`, recent, 0.68)) continue;
      const nextPocketFlowCount = selected.filter(pocketFlow).length + (pocketFlow(draft) ? 1 : 0);
      const nextTotal = selected.length + 1;
      if (pocketFlow(draft) && nextPocketFlowCount / nextTotal > maxPocketFlowRatio && drafts.some((item) => !pocketFlow(item) && !selected.includes(item))) continue;
      selected.push({ ...draft, validation });
      counts[draft.kind] += 1;
    }
  }
  return { drafts: selected, counts, pocketFlowRatio: selected.length ? selected.filter(pocketFlow).length / selected.length : 0 };
}

export function createQueue({ memory, localModel, recent = [] }) {
  return {
    async prepare(limit = 12) {
      if (!localModel?.generate) return { status: "needs_model", drafts: [], memorySize: memory.length };
      const generated = await localModel.generate({ task: "draft_mixed_queue", sources: memory.slice(-limit) });
      return { status: "ready", ...mixQueue(generated, { recent }), memorySize: memory.length };
    },
  };
}
