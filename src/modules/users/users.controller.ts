import {
  BadRequestException,
  Body,
  Controller,
  FileTypeValidator,
  Get,
  HttpCode,
  HttpStatus,
  MaxFileSizeValidator,
  ParseFilePipe,
  Patch,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { randomBytes } from 'crypto';

import { CurrentUser, Protected } from '@/shared/decorators';

import { UsersClientGrpc } from './users.grpc';
import { GetMeResponse, PatchUserRequestDTO } from './dto';
import { MediaClientGrpc } from '../media/media.grpc';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersClient: UsersClientGrpc,
    private readonly mediaClient: MediaClientGrpc,
  ) {}

  @Get('@me')
  @ApiOperation({
    summary: 'Get current user profile',
    description: 'Sends a confirmation code to a new email address',
  })
  @ApiOkResponse({
    type: GetMeResponse,
  })
  @ApiBearerAuth()
  @Protected()
  @HttpCode(HttpStatus.OK)
  async getMe(@CurrentUser() userId: string) {
    const { user } = await this.usersClient.call('getMe', { id: userId });

    return user;
  }

  @Patch('@me')
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @Protected()
  patchUser(@CurrentUser() userId: string, @Body() dto: PatchUserRequestDTO) {
    return this.usersClient.call('patchUser', {
      userId,
      name: dto.name,
    });
  }

  @Patch('@me/avatar')
  @ApiOperation({
    summary: 'Update user avatar',
    description: 'Uploads a new avatar for the authenticated user',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Image file to upload',
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiBearerAuth()
  @Protected()
  @UseInterceptors(FileInterceptor('file'))
  @HttpCode(HttpStatus.OK)
  async changeAvatar(
    @CurrentUser() userId: string,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({
            maxSize: 10 * 1024 * 1024,
            message: 'Размер файла не должен превышать 10Mb',
          }),
          new FileTypeValidator({
            fileType: /(jpg|jpeg|png|webp|gif)$/i,
          }),
        ],
        exceptionFactory(error) {
          if (error.includes('File is too large'))
            throw new BadRequestException(
              'Размер файла не должен превышать 10Mb',
            );
          if (error.includes('Invalid file type'))
            throw new BadRequestException(
              'Разрешены только изображения форматов: JPG, PNG, WEBP, GIF',
            );
          throw new BadRequestException('Некорректный файл');
        },
      }),
    )
    file: Express.Multer.File,
  ) {
    const response = await this.mediaClient.call('upload', {
      fileName: randomBytes(16).toString('hex'),
      folder: 'users',
      contentType: file.mimetype,
      data: new Uint8Array(file.buffer),
      resizeWidth: 512,
      resizeHeight: 512,
    });

    return this.usersClient.call('patchUser', {
      userId,
      avatar: response.key,
    });
  }
}
