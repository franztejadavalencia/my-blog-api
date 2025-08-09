import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from '../entities/category.entity';
import { Repository } from 'typeorm';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { UpdateCategoryDto } from '../dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  async findAll() {
    const result = await this.categoryRepository.find();
    return result;
  }

  async findOne(id: number) {
    const result = await this.categoryRepository.findOne({
      where: { id },
    });
    if (!result) {
      throw new NotFoundException(`Category with id: ${id} not found`);
    }
    return result;
  }

  async findPostsByCategoryId(id: number) {
    const result = await this.categoryRepository.findOne({
      where: { id },
      relations: ['posts'],
    });
    if (!result) {
      throw new BadRequestException(`Category with id: ${id} not found`);
    }
    return result.posts;
  }

  async create(body: CreateCategoryDto) {
    try {
      const newCategory = await this.categoryRepository.save(body);
      return this.findOne(newCategory.id);
    } catch {
      throw new NotFoundException(`Error creating category`);
    }
  }

  async update(id: number, body: UpdateCategoryDto) {
    try {
      const finded = await this.findOne(id);
      const updated = this.categoryRepository.merge(finded, body);
      const result = await this.categoryRepository.save(updated);
      return result;
    } catch {
      throw new BadRequestException(`Error updating category`);
    }
  }

  async delete(id: number) {
    try {
      await this.categoryRepository.delete(id);
      return { message: 'Category deleted' };
    } catch {
      throw new BadRequestException(`Error deleting category`);
    }
  }
}
