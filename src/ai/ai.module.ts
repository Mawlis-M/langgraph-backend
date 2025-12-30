import { Module } from "@nestjs/common";
import { AiController } from "./ai.controller";
import { AiService } from "./ai.services";
import { HttpModule, HttpService } from "@nestjs/axios";
import { VapiService } from "./vapi.services";


@Module({
  imports:[HttpModule],
  controllers: [AiController],
  providers: [AiService,VapiService],
  exports: [AiService]
})
export class AiModule {}
