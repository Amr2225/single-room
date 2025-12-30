import fastifyCookie from '@fastify/cookie';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import { ZodValidationPipe } from 'nestjs-zod';
import { ValidationExceptionFilter } from '@lib/zodValidation';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({
      ignoreTrailingSlash: true,
      logger: false,
    })
  );

  // Global validation pipe - validates all incoming requests
  app.useGlobalPipes(new ZodValidationPipe());
  app.useGlobalFilters(new ValidationExceptionFilter());

  await app.register(fastifyCookie, {
    secret: process.env.COOKIE_SECRET,
  });

  app.getHttpAdapter().getInstance().decorateReply('setHeader', function (key, value) { this.raw.setHeader(key, value); });
  app.getHttpAdapter().getInstance().decorateReply('end', function () { this.raw.end(); });

  app.setGlobalPrefix("api/v1");
  await app.listen(process.env.PORT ?? 3000, "0.0.0.0");
}

bootstrap();
