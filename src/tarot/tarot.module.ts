import { Module } from '@nestjs/common';
import { TarotController } from './tarot.controller.js';

@Module({
  controllers: [TarotController],
})
export class TarotModule {}
