import {
  Controller,
  Get,
  Post,
  Param,
  ParseIntPipe,
  Body,
} from '@nestjs/common';
import { AppService } from './app.service';

@Controller('user')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getUsers(): { id: number; name: string }[] {
    return this.appService.getUsers();
  }

  @Get(':id')
  getUser(
    @Param('id', ParseIntPipe) id: number,
  ): { id: number; name: string } | undefined {
    return this.appService.getUser(id);
  }
  @Post('add')
  addUser(@Body('name') name: string): { id: number; name: string } {
    return this.appService.addUser(name);
  }
  @Get('delete/:id')
  deleteUser(
    @Param('id', ParseIntPipe) id: number,
  ): { id: number; name: string } | boolean {
    return this.appService.deleteUser(id);
  }
}
