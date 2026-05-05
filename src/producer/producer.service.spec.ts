import { Test, TestingModule } from '@nestjs/testing';
import { ProducerService } from './producer.service';
import { ClientProxy } from '@nestjs/microservices';
import { of } from 'rxjs';

describe('ProducerService', () => {
  let service: ProducerService;
  let client: ClientProxy;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProducerService,
        {
          provide: 'NOTIFICATIONS_SERVICE',
          useValue: {
            emit: jest.fn().mockReturnValue(of({})),
          },
        },
      ],
    }).compile();

    service = module.get<ProducerService>(ProducerService);
    client = module.get<ClientProxy>('NOTIFICATIONS_SERVICE');
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should emit a notification_created event', async () => {
    const message = 'Test message';
    const result = await service.sendNotification(message);

    expect(client.emit).toHaveBeenCalledWith('notification_created', expect.objectContaining({
      message,
      id: expect.any(String),
      timestamp: expect.any(String),
    }));
    expect(result.success).toBe(true);
    expect(result.message).toBe(message);
  });
});
