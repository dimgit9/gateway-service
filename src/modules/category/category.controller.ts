import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';

import { CategoryClientGrpc } from './category.grpc';

@Controller('categories')
export class CategoryController {
  constructor(private readonly client: CategoryClientGrpc) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async getAll() {
    const response = await this.client.call('getAllCategories', {});

    return Array.isArray(response.categories) ? response.categories : response;
  }
}
