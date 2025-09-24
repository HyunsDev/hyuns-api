import { Controller, Get } from '@nestjs/common';
import { NotionTodoService } from './notion-todo.service';

@Controller('notion/todos')
export class NotionTodoController {
  constructor(private readonly notionTodoService: NotionTodoService) {}

  @Get()
  listUsers() {
    return this.notionTodoService.hello();
  }
}
