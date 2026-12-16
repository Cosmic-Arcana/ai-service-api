import { Global, Module } from '@nestjs/common';
// Idempotency is switched off for now; the owner will go through it by hand.
// import { IdempotencyStore } from './idempotency/idempotency-store.service.js';

@Global()
@Module({
  // providers: [IdempotencyStore],
  // exports: [IdempotencyStore],
})
export class CommonModule {}
