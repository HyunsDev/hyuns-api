import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  async hello() {
    return {
      message: 'Hello World!',
    };
  }
}
