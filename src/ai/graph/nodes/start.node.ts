import { AIMessage } from "@langchain/core/messages";

export async function startNode(state) {
  return {
    messages: [
      ...state.messages,
      new AIMessage("Hi! I’m your AI assistant. How can I help you today?"),
    ],
  };
}
