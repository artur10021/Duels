import { Controller, Post, Body, Get, UseInterceptors } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './users.model';
import { DuelUserDto } from './dto/duel-user.dto';
import { CacheInterceptor } from '@nestjs/cache-manager';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async create(@Body() dto: CreateUserDto) {
    const user = await this.usersService.create(dto);
    return user;
  }

  @Post('duel')
  async duel(@Body() dto: DuelUserDto) {
    const user = await this.usersService.duel(dto);
    return user;
  }

  @UseInterceptors(CacheInterceptor)
  @Get('list')
  async listUsers(): Promise<Partial<User>[]> {
    const users = await this.usersService.listUsers();
    return users;
  }
}
