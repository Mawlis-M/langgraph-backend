import { Controller, Post, Body, Res, UseInterceptors } from "@nestjs/common";
import { AiService } from "./ai.services";
import { VapiService } from "./vapi.services";
import { Response } from 'express';
import { VapiResponseInterceptor } from "src/interceptors/vapi-response.interceptor";

@UseInterceptors(new VapiResponseInterceptor())
@Controller("vapi")
export class AiController {
  constructor(private readonly aiService: AiService, private readonly vapiService: VapiService) { }

  @Post("/events")
  async handleVapiEvent(@Body() payload: any) {
    
    const lastUserMessage = [payload.message]
    .find(m => m.type === 'assistant.started');
    // if (payload.type !== "transcript.completed") return;
    console.log("payload from events", lastUserMessage)

    // let assisPayload = {
    //   type: "assistant-request",
    //   ...payload
    // }
    let initialResponse = await this.aiService.generateAssistant(lastUserMessage);
  console.log("initial response",initialResponse)
    return false;
    const callId = payload.call.id;
    const userText = payload.transcript;

    const result = await this.aiService.run({
      sessionId: callId,
      input: userText,
    });

    await this.vapiService.speak(callId, result.text);
  }

  @Post('/chat/completions')
  async chatCompletions(@Body() payload: any, @Res() res: Response) {
    // console.log('payload', payload);
    console.log('HIT /vapi/chat/completions');

    const lastUserMessage = [...payload.messages]
      .reverse()
      .find(m => m.role === 'user');

    console.log(payload);

    console.log("message", lastUserMessage)
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    res.write(`data: {"choices":[{"delta":{"content":"W today is monday all over the world "}}]}\n\n`);
    res.write('data: [DONE]\n\n');
    res.end();
  }

}
