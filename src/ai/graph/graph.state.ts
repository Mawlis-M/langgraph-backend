// graph.state.ts
export type VoiceState = {
    sessionId: string;
    userInput: string;
    responseText?: string;
    endCall?: boolean;
  };
  