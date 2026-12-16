import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AI_MESSAGE_PATTERNS } from '../common/messaging/ai-message-patterns.js';
import { DrawTarotCardsRpcDto, GetTarotCardRpcDto } from '@cosmic-arcana/contracts';
import type { DrawCardsResult } from './contracts/draw-cards.contract.js';
import type { GetTarotCardResult } from './contracts/tarot-card.contract.js';
import { drawReading, getTarotCard } from './tarot-use-cases.js';
import { RequireScopes, SpreadScope } from '@cosmic-arcana/sdk';

@Controller()
export class TarotController {
  @RequireScopes([SpreadScope.CREATE])
  @MessagePattern(AI_MESSAGE_PATTERNS.drawCards)
  draw(@Payload() envelope: DrawTarotCardsRpcDto): DrawCardsResult {
    return drawReading(envelope.data);
  }

  @RequireScopes([SpreadScope.READ])
  @MessagePattern(AI_MESSAGE_PATTERNS.tarotCard)
  card(@Payload() envelope: GetTarotCardRpcDto): GetTarotCardResult {
    return getTarotCard(envelope.data);
  }
}
