import { ChatOpenAI } from "@langchain/openai";

const llm = new ChatOpenAI({
  model: "gpt-4o-mini",
  temperature: 0.2,
});

export async function agentNode(state: any) {
  const response = await llm.invoke(state.messages);

  return {
    messages: [...state.messages, response],
  };
}
