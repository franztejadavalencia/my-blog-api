import { BadRequestException, Injectable } from '@nestjs/common';
import { CreatePostDto } from '../dto/create-post.dto';
import { UpdatePostDto } from '../dto/update-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from '../entities/post.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
  ) {}

  async findAll() {
    const posts = await this.postsRepository.find({
      relations: ['user.profile', 'categories'],
    });
    return posts;
  }

  async findOne(id: number) {
    const result = await this.postsRepository.findOne({
      where: { id },
      relations: ['user.profile', 'categories'],
    });
    if (!result) {
      throw new BadRequestException(`Finding error`);
    }
    return result;
  }

  async findAllByCategoryId(categoryId: number) {
    const result = await this.postsRepository.find({
      where: { categories: { id: categoryId } },
    });
    return result;
  }

  async create(body: CreatePostDto) {
    try {
      const result = await this.postsRepository.save({
        ...body,
        user: { id: body.userId },
        categories: body.categoryIds?.map((id) => ({ id })),
      });
      return this.findOne(result.id);
    } catch (error) {
      throw new BadRequestException(`Error creating: ${error}`);
    }
  }

  async update(id: number, body: UpdatePostDto) {
    try {
      const finded = await this.findOne(id);
      const result = this.postsRepository.merge(finded, {
        ...body,
        user: { id: body.userId },
        // categories: body.categoryIds?.map((id) => ({ id })),
      });
      await this.postsRepository.save(result);
      return result;
    } catch (error) {
      throw new BadRequestException(`Error updating: ${error}`);
    }
  }

  async delete(id: number) {
    try {
      await this.postsRepository.delete(id);
      return { message: `Deleted` };
    } catch (error) {
      throw new BadRequestException(`Error deleting: ${error}`);
    }
  }
}
