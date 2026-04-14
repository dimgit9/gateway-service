import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';

import { TheatreClientGrpc } from './theatre.grpc';
import { Protected } from '@/shared/decorators';
import { Role } from '@/shared/guards';
import { CreateTheatreRequestDTO } from './dto';

@Controller('theatres')
export class TheatreController {
  constructor(private readonly theatreClient: TheatreClientGrpc) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async getAll() {
    const response = await this.theatreClient.call('listTheatres', {});

    return Array.isArray(response.theatres) ? response.theatres : [];
  }

  @Protected(Role.ADMIN)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async getBySlug(@Body() dto: CreateTheatreRequestDTO) {
    return await this.theatreClient.call('createTheatre', dto);
  }
}
