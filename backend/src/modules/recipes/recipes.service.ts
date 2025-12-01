import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RecipesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(type?: string) {
    return this.prisma.recipe.findMany({
      where: type ? { type } : undefined,
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const recipe = await this.prisma.recipe.findUnique({
      where: { id },
    });

    if (!recipe) {
      throw new NotFoundException(`Recipe with id ${id} not found`);
    }

    return recipe;
  }

  async findRandom(type?: string) {
    const where = type ? { type } : undefined;

    const count = await this.prisma.recipe.count({ where });

    if (!count) {
      throw new NotFoundException(
        type ? `No recipes found for type "${type}"` : 'No recipes found',
      );
    }

    const skip = Math.floor(Math.random() * count);

    return this.prisma.recipe.findFirst({
      where,
      orderBy: { id: 'asc' },
      skip,
    });
  }

  searchByTitle(query: string) {
    return this.prisma.recipe.findMany({
      where: {
        title: {
          contains: query,
          mode: 'insensitive',
        },
      },
      orderBy: { id: 'asc' },
    });
  }
}

