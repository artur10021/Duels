import {
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './users.model';
import { CreateUserDto } from './dto/create-user.dto';
import { DuelUserDto } from './dto/duel-user.dto';
import { Op } from 'sequelize';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User) private userModel: typeof User) {}

  private readonly logger = new Logger(UsersService.name);

  async create(dto: CreateUserDto): Promise<User> {
    try {
      const user = await this.userModel.create(dto);
      this.logger.debug(
        `Был создан новый пользователь с ${user.username} с id ${user.id}`,
      );
      return user;
    } catch (err) {
      this.logger.error(err);
      throw new InternalServerErrorException('Database error');
    }
  }

  async duel(dto: DuelUserDto) {
    try {
      this.logger.debug(
        `Дуэль между польхователями с id  ${dto.firstUserId} и с id ${dto.secondUserId}`,
      );

      const users = await this.userModel.findAll({
        where: {
          [Op.or]: [{ id: dto.firstUserId }, { id: dto.secondUserId }],
        },
      });

      if (users.length < 2) {
        throw new NotFoundException('Один из пользователей не найден');
      }

      const [firstUser, secondUser] = users;

      const winner = Math.random() < 0.5 ? firstUser : secondUser;

      await winner.increment('totalPoints', { by: 1 });

      this.logger.debug(
        `Победитель пользователь ${winner.username} с id ${winner.id}`,
      );

      return await winner.reload();
    } catch (err) {
      this.logger.error(err);
      throw new InternalServerErrorException('Database error');
    }
  }

  async listUsers(): Promise<User[]> {
    try {
      this.logger.debug(`Был запрошен список топа`);
      return await this.userModel.findAll({
        order: [['totalPoints', 'DESC']],
      });
    } catch (err) {
      this.logger.error(err);
      throw new InternalServerErrorException('Database error');
    }
  }
}
