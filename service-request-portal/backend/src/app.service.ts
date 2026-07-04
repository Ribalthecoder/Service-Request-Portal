import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: 'ok',
      service: 'service-request-portal-backend',
      timestamp: new Date().toISOString(),
    };
  }
}