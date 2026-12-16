import { Controller, Inject } from '@nestjs/common';
import { MessagePattern, Payload, RpcException } from '@nestjs/microservices';
import { RequireScopes, SpreadScope } from '@cosmic-arcana/sdk';
import { DrawTarotCardsRpcDto, InterpretTarotReadingRpcDto } from '@cosmic-arcana/contracts';
import { AI_MESSAGE_PATTERNS } from '../common/messaging/ai-message-patterns.js';
import { createPrediction } from './create-prediction.use-case.js';
import { InterpretationRefusedError } from './interpretation-refused.error.js';
import { READING_INTERPRETER, type ReadingInterpreterPort } from './reading-interpreter.port.js';

@Controller()
export class PredictionController {
  constructor(@Inject(READING_INTERPRETER) private readonly interpreter: ReadingInterpreterPort) {}

  @RequireScopes([SpreadScope.CREATE])
  @MessagePattern(AI_MESSAGE_PATTERNS.createPrediction)
  async create(@Payload() envelope: DrawTarotCardsRpcDto) {
    try {
      return await createPrediction(envelope.data, this.interpreter);
    } catch (error) {
      if (error instanceof InterpretationRefusedError) {
        throw new RpcException({ code: error.code, message: error.message });
      }
      throw error;
    }
  }

  @RequireScopes([SpreadScope.CREATE])
  @MessagePattern(AI_MESSAGE_PATTERNS.interpretReading)
  async interpret(@Payload() envelope: InterpretTarotReadingRpcDto) {
    try {
      return await this.interpreter.interpret({
        question: envelope.data.question,
        cards: envelope.data.cards,
      });
    } catch (error) {
      if (error instanceof InterpretationRefusedError) {
        throw new RpcException({ code: error.code, message: error.message });
      }
      throw error;
    }
  }
}
