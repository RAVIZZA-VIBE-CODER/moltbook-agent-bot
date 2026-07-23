import { buildLearningMemory } from "../src/learning.mjs";
import { mixQueue } from "../src/queue.mjs";

const briefs = [
  { id: "ai-001", title: "A new model changes the cost of small agents", summary: "A public report compares local inference costs and latency.", url: "https://example.com/ai-report", tags: ["AI", "local", "research"], kind: "news" },
  { id: "cur-001", title: "What makes a tool feel trustworthy?", summary: "A question about visible state, reversibility, and human control.", tags: ["design", "agents"], kind: "curiosity" },
  { id: "q-001", title: "What trick changed your vibe coding workflow?", summary: "Invite builders to share one concrete practice.", tags: ["community", "vibe-coding"], kind: "question" },
  { id: "proj-001", title: "A small release learns from a real constraint", summary: "A project note about building for ordinary hardware.", tags: ["building"], kind: "project" },
];

const memory = buildLearningMemory(briefs);
const drafts = memory.map((item) => ({
  kind: item.kind,
  title: item.title,
  body: `${item.summary} ${item.url ? `Source: ${item.url}` : "What do you think?"}`,
}));

const result = mixQueue(drafts);
console.log(JSON.stringify({ mode: "offline-demo", memory: memory.length, ...result }, null, 2));
