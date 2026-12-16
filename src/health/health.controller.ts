import { Controller, Get } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import {
  HealthCheck,
  HealthCheckResult,
  HealthCheckService,
  MemoryHealthIndicator,
} from '@nestjs/terminus';
import { AI_MESSAGE_PATTERNS } from '../common/messaging/ai-message-patterns.js';
import { Public } from '@cosmic-arcana/sdk';
import { HealthCheckRpcDto } from '@cosmic-arcana/contracts';

const HEAP_LIMIT_BYTES = 512 * 1024 * 1024;

@Public()
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly memory: MemoryHealthIndicator,
  ) {}

  /** Liveness stays dependency-free: a failing dependency must not trigger a pod restart. */
  @Get('live')
  live(): { status: string } {
    return { status: 'ok' };
  }

  @Get('ready')
  @HealthCheck()
  ready(): Promise<HealthCheckResult> {
    return this.health.check([() => this.memory.checkHeap('memory_heap', HEAP_LIMIT_BYTES)]);
  }

  @MessagePattern(AI_MESSAGE_PATTERNS.health)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- the payload is declared so the global pipe validates it
  checkOverTcp(@Payload() _payload: HealthCheckRpcDto): { status: string } {
    return { status: 'ok' };
  }
}
