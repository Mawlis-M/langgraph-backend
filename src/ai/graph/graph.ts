import { StateGraph, START, END, Annotation } from "@langchain/langgraph";


import { startNode } from "./nodes/start.node";
import { agentNode } from "./nodes/agent.node";
import { endNode } from "./nodes/end.node";

export function createGraph() {

    const AgentState = Annotation.Root({
        input: Annotation<string>(),
        userId: Annotation<string>(),
        firstMessage: Annotation<string>(),
        lastMessage: Annotation<string>(),
        history: Annotation<any[]>(),
        reasoning: Annotation<string>(),
        tool_call: Annotation<any>(),
        tool_result: Annotation<any>(),
        response: Annotation<string>(),
        next: Annotation<'tool' | 'end'>(), // ensure it's typed correctly
    });
    const graph = new StateGraph(AgentState);

    graph
        .addNode("start", startNode)
        .addNode("agent", agentNode)
        .addNode("end", endNode)
        .addEdge(START, "start")
        .addEdge("start", "agent")
        .addEdge("agent", "end")
        .addEdge("end", END)

    return graph.compile();
}
