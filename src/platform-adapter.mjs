export function createPlatformAdapter(adapter = {}) {
  const call = async (name, input) => {
    if (typeof adapter[name] !== "function") return { status: "needs_adapter", action: name, input };
    return adapter[name](input);
  };
  return {
    publish: (draft) => call("publish", draft),
    comment: (input) => call("comment", input),
    follow: (input) => call("follow", input),
    readFeed: (input) => call("readFeed", input),
  };
}
