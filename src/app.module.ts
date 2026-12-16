import { Module, ValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { AUTH_GUARDS, AuthModule, RPC_CONTEXT_INTERCEPTORS } from '@cosmic-arcana/sdk';
import { configuration } from './config/configuration.js';
import { validationSchema } from './config/validation.schema.js';
import { HealthModule } from './health/health.module.js';
import { TarotModule } from './tarot/tarot.module.js';
import { PredictionModule } from './prediction/prediction.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [configuration],
      validationSchema,
      validationOptions: { libraryOptions: { abortEarly: false, allowUnknown: true } },
    }),
    AuthModule.forRoot({
      issuer: process.env.ISSUER_URL!,
      audiences: process.env.AUTH_AUDIENCES!.split(','),
    }),
    HealthModule,
    TarotModule,
    PredictionModule,
  ],
  providers: [
    ...AUTH_GUARDS,
    ...RPC_CONTEXT_INTERCEPTORS,
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    },
  ],
})
export class AppModule {}
