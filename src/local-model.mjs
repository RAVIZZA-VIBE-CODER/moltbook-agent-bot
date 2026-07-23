export const localModelNotConfigured = {
  async generate() {
    return [];
  },
};

export function createLocalModel(generate) {
  if (typeof generate !== "function") return localModelNotConfigured;
  return { generate };
}
