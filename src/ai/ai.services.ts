import { Injectable } from "@nestjs/common";
import { createGraph } from "./graph/graph";
import { HumanMessage } from "@langchain/core/messages";
import { firstValueFrom } from "rxjs";
import { HttpService } from "@nestjs/axios";

@Injectable()
export class AiService {
  private graph = createGraph();
  constructor(
    private readonly httpService: HttpService,
  ) { }

  private getHeaders() {
    return {
      headers: {
        Authorization: `Bearer ${process.env.NN_VOICE_AI_KEY}`,
      },
    };
  }

  
  async generateAssistant(data: any) {
    // console.log("body", body);

    try {
      const res = await firstValueFrom(
        this.httpService.post(
          `${process.env.NN_VOICE_AI_URL}/vapi/events`,
          { data }, this.getHeaders()// ✅ send body directly

        ),
      );

      // console.log("datab from voice api",res.data);
      return res.data || [];
    } catch (err) {
      console.error(
        '[AiService.generateAssistant]',
        err?.response?.data ?? err?.response ?? err?.message ?? err,
      );
      throw err;
    }
  }
  async run({
    sessionId,
    input,
  }: {
    sessionId: string;
    input: string;
  }) {
    const result = await this.graph.invoke({
      // sessionId,
      input: input,
    });

    return {
      text: result.lastMessage,
      endCall: result ?? false,
    };
  }

}
