import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import type { LogLevel } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module.js';
import type { AppConfig } from './config/configuration.js';
import { StructuredLogger } from './common/logging/structured-logger.service.js';
import { correlationMiddleware } from '@cosmic-arcana/sdk';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });

  const config = app.get(ConfigService);
  const serviceName = config.getOrThrow<string>('serviceName');
  const logger = new StructuredLogger(serviceName, config.getOrThrow<LogLevel>('logLevel'));
  app.useLogger(logger);
  app.use(correlationMiddleware);

  const tcp = config.getOrThrow<AppConfig['tcp']>('tcp');
  const http = config.getOrThrow<AppConfig['http']>('http');

  // Share the global validation pipe and authentication guards with the TCP transport.
  app.connectMicroservice<MicroserviceOptions>(
    { transport: Transport.TCP, options: { host: tcp.host, port: tcp.port } },
    { inheritAppConfig: true },
  );

  app.enableShutdownHooks();

  await app.startAllMicroservices();
  await app.listen(http.port);

  logger.log('service started', {
    context: 'Bootstrap',
    httpPort: http.port,
    tcpPort: tcp.port,
    nodeEnv: config.getOrThrow<string>('nodeEnv'),
  });

  for (const signal of ['SIGTERM', 'SIGINT'] as const) {
    process.once(signal, () => {
      logger.log('shutdown signal received', { context: 'Bootstrap', signal });
    });
  }
}

void bootstrap();
