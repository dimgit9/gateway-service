import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
} from '@nestjs/common';

import { HallClientGrpc } from './hall.grpc';
import { Protected } from '@/shared/decorators';
import { Role } from '@/shared/guards';
import { CreateHallRequestDTO } from './dto';

@Controller('halls')
export class HallController {
  constructor(private readonly hallClient: HallClientGrpc) {}

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getById(@Param('id') id: string) {
    const { hall } = await this.hallClient.call('getHall', { id });

    return hall;
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async getAll(@Query('theatreId') theatreId: string) {
    const response = await this.hallClient.call('listHallsByTheatre', {
      theatreId,
    });

    return Array.isArray(response.halls) ? response.halls : [];
  }

  @Protected(Role.ADMIN)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateHallRequestDTO) {
    return await this.hallClient.call('createHall', dto);
  }
}
