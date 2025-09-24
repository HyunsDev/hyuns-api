import { Injectable } from '@nestjs/common';
import { Client } from '@notionhq/client';

@Injectable()
export class NotionTodoService {
  private notion: Client;

  constructor() {
    const notion = new Client({ auth: process.env.NOTION_API_KEY });
    this.notion = notion;
  }

  async hello() {
    return await this.notion.users.list({});
  }
}
