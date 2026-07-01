export type IChatQuery = {
  question: string;
};

// A single piece of retrieved context fed to the LLM as grounding.
export type IRAGContextChunk = {
  source: string; // e.g. "input:<id>", "dashboard:wip-summary"
  content: string;
};

export type IChatResponse = {
  answer: string;
  contextUsed: IRAGContextChunk[];
};
