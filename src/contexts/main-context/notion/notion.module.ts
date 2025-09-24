import { Module } from '@nestjs/common';
import { NotionTodoModule } from './notion-todo/notion-todo.module';

@Module({
  imports: [NotionTodoModule],
  controllers: [],
  providers: [],
})
export class NotionModule {}
