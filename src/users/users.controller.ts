import { Controller, Post, Body, Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './users.model';
import { DuelUserDto } from './dto/duel-user.dto';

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
    console.log(
      `Дуэль между польхователями с id  ${dto.firstUserId} и с id ${dto.secondUserId}`,
    );

    const user = await this.usersService.duel(dto);
    console.log(`Победитель пользователь ${user.username} с id ${user.id}`);
  }

  @Get('list')
  async listUsers(): Promise<Partial<User>[]> {
    const users = await this.usersService.listUsers();
    return users;
  }
}
