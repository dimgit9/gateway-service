import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { HealthResponseDTO } from './dto';

@Controller()
export class AppController {
  public constructor(private readonly appService: AppService) {}

  @ApiOperation({
    summary: 'Welcome endpoint',
    description: 'Returns a simple welcome message',
  })
  @Get()
  public getHello() {
    return this.appService.getHello();
  }

  @ApiOperation({
    summary: 'Health check',
    description: 'Checks if a gateway is running',
  })
  @ApiOkResponse({
    type: HealthResponseDTO,
  })
  @Get('/health')
  public health() {
    return this.appService.health();
  }
}
