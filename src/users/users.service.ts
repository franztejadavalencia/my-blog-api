import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto, UpdateUserDto } from './dtos/user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findAll() {
    const result = await this.usersRepository.find();
    return result;
  }

  async findOne(id: number) {
    const result = await this.usersRepository.findOne({
      where: { id },
      relations: ['profile', 'posts'],
    });
    if (!result) {
      throw new NotFoundException(`Usuario con id: ${id} no encontrado`);
    }
    return result;
  }

  async findProfileByUserId(id: number) {
    const user = await this.findOne(id);
    return user.profile;
  }

  async findPostsByUserId(id: number) {
    const user = await this.findOne(id);
    return user.posts;
  }

  async create(body: CreateUserDto) {
    try {
      const result = await this.usersRepository.save(body);
      return result;
    } catch (error) {
      throw new BadRequestException(`Error creating user: ${error}`);
    }
  }

  async update(id: number, changes: UpdateUserDto) {
    try {
      const finded = await this.findOne(id);
      const result = this.usersRepository.merge(finded, changes);
      await this.usersRepository.save(result);
      return result;
    } catch (error) {
      throw new BadRequestException(`Error Updating: ${error}`);
    }
  }

  async delete(id: number) {
    try {
      await this.usersRepository.delete(id);
      return { message: `Deleted` };
    } catch (error) {
      throw new BadRequestException(`Error deleting: ${error}`);
    }
  }
}
