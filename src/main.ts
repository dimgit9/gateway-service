import './observability/tracing';

import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { Logger, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';

import { AppModule } from './core/app.module';
import { getCorsConfig, getValidationPipeConfig } from './core/config';
import { GrpcExceptionFilter } from './shared/filters';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    rawBody: true,
  });

  const configService = app.get(ConfigService);
  const logger = new Logger();

  app.use(cookieParser(configService.getOrThrow<string>('COOKIES_SECRET')));

  // Pipes
  app.useGlobalPipes(new ValidationPipe(getValidationPipeConfig()));

  // Filters
  app.useGlobalFilters(new GrpcExceptionFilter());

  // CORS
  app.enableCors(getCorsConfig(configService));

  // Swagger
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Gateway API')
    .setDescription('API Gateway for my microservices')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();
  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup('/docs', app, swaggerDocument, {
    yamlDocumentUrl: '/openapi.yaml',
  });

  const port = configService.getOrThrow<string>('HTTP_PORT');
  const host = configService.getOrThrow<string>('HTTP_HOST');

  await app.listen(port);

  logger.log(`Gateway Service started: ${host}`);
  logger.log(`Swagger: ${host}/docs`);
}
bootstrap();
