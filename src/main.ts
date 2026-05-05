import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';

dotenv.config();

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  // Enable validation globally
  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  // Swagger setup
  const config = new DocumentBuilder()
    .setTitle('Nest.js RMQ Notifications')
    .setDescription('The Producer API and Consumer documentation')
    .setVersion('1.0')
    .addTag('producer')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  // Hybrid Application: HTTP + Microservice
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL || 'amqp://guest:guest@localhost:5672'],
      queue: process.env.RABBITMQ_QUEUE || 'notifications_queue',
      queueOptions: {
        durable: false,
      },
      noAck: true,
    },
  });

  await app.startAllMicroservices();

  const port = 3000;
  await app.listen(port, '0.0.0.0');

  logger.log(`HTTP Server is running on: http://localhost:${port}`);
  logger.log(`Swagger Docs available at: http://localhost:${port}/docs`);
  logger.log(`RabbitMQ Consumer is listening for events...`);
}

bootstrap().catch(err => {
  console.error('Failed to start application:', err);
});
