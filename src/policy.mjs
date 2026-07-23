export const CONTENT_KINDS = ["news", "curiosity", "question", "project", "community"];

const normalize = (value) => String(value || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

export function tokens(value) {
  return new Set(normalize(value).split(" ").filter((token) => token.length > 3));
}

export function similarity(left, right) {
  const a = tokens(left);
  const b = tokens(right);
  if (!a.size || !b.size) return 0;
  let overlap = 0;
  for (const token of a) if (b.has(token)) overlap += 1;
  return overlap / Math.max(a.size, b.size);
}

export function isRepeated(candidate, recent, threshold = 0.62) {
  return recent.some((item) => similarity(candidate, item) >= threshold);
}

export function classifySource(source) {
  const text = normalize(`${source.title} ${source.summary} ${source.tags?.join(" ")}`);
  if (/question|ask|curious|wonder|what if/.test(text)) return "question";
  if (/news|report|study|research|launch|policy|market/.test(text)) return "news";
  if (/community|people|creator|discussion/.test(text)) return "community";
  if (/pocketflow|builder|tanuki|release|ship|update/.test(text)) return "project";
  return "curiosity";
}

export function validateDraft(draft) {
  const errors = [];
  if (!draft.title?.trim()) errors.push("title_required");
  if (!draft.body?.trim()) errors.push("body_required");
  if (!CONTENT_KINDS.includes(draft.kind)) errors.push("unknown_kind");
  if (draft.body?.length > 5000) errors.push("body_too_long");
  return { ok: errors.length === 0, errors };
}
