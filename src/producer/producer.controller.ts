
import { Controller, Post, Body, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiProperty } from '@nestjs/swagger';
import { ProducerService } from './producer.service';
import { IsString, IsOptional, IsUUID } from 'class-validator';

class CreateNotificationDto {
  @ApiProperty({ description: 'The message to send', example: 'Hello from microservice!' })
  @IsString()
  message: string;

  @ApiProperty({ description: 'Optional unique identifier for idempotency', required: false, example: '550e8400-e29b-41d4-a716-446655440000' })
  @IsOptional()
  @IsUUID()
  id?: string;
}

@ApiTags('producer')
@Controller('api/notifications')
export class ProducerController {
  constructor(private readonly producerService: ProducerService) {}

  @Post()
  @ApiOperation({ summary: 'Send a new notification' })
  async createNotification(@Body() dto: CreateNotificationDto) {
    return this.producerService.sendNotification(dto.message, dto.id);
  }

  @Get('health')
  @ApiOperation({ summary: 'Check health status' })
  getHealth() {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }
}
