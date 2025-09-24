import { Module } from '@nestjs/common';
import { NotionTodoController } from './notion-todo.controller';
import { NotionTodoService } from './notion-todo.service';

@Module({
  imports: [],
  providers: [NotionTodoService],
  controllers: [NotionTodoController],
})
export class NotionTodoModule {}
