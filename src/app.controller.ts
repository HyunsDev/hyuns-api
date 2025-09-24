import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  listUsers() {
    return this.appService.getUsers();
  }

  @Get('create')
  createUser() {
    return this.appService.createUser(new Date().toISOString(), 'Test User');
  }
}
