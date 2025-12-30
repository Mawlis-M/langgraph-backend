// vapi.service.ts
import axios from "axios";

export class VapiService {
  private baseUrl = "https://api.vapi.ai";
  private headers = {
    Authorization: `Bearer ${process.env.VAPI_API_KEY}`,
    "Content-Type": "application/json",
  };

  async speak(callId: string, text: string) {
    await axios.post(
      `${this.baseUrl}/calls/${callId}/messages`,
      {
        type: "response.create",
        response: {
          type: "text",
          text,
        },
      },
    );
  }

  async endCall(callId: string) {
    await axios.post(
      `${this.baseUrl}/calls/${callId}/messages`,
      { type: "call.end" },
      { headers: this.headers },
    );
  }
}
