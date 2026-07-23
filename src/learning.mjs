import { classifySource } from "./policy.mjs";

export function normalizeBrief(brief) {
  return {
    id: brief.id || `source-${Date.now()}`,
    title: String(brief.title || "Untitled source").trim(),
    summary: String(brief.summary || "").trim(),
    url: brief.url || null,
    source: brief.source || "NewsFlow",
    tags: Array.isArray(brief.tags) ? brief.tags.map(String) : [],
    kind: brief.kind || classifySource(brief),
    capturedAt: brief.capturedAt || new Date().toISOString(),
  };
}

export function buildLearningMemory(briefs) {
  return briefs.map(normalizeBrief).map((brief) => ({
    ...brief,
    retrievalKey: `${brief.kind}:${brief.tags.slice(0, 4).join(",") || "general"}`,
    learningNote: `Use ${brief.source} as a source, preserve the link, and add an original observation rather than repeating the headline.`,
  }));
}

export function buildPromptContext(memory, limit = 8) {
  return memory.slice(-limit).map((item) => ({
    title: item.title,
    summary: item.summary,
    url: item.url,
    kind: item.kind,
    tags: item.tags,
  }));
}
