import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {
      message: 'Welcome to Gateway API',
    };
  }

  public health() {
    return {
      status: 'OK',
      timestamp: new Date().toISOString(),
    };
  }
}
