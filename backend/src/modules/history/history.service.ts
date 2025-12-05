import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateHistoryDto, RecipeType } from './dtos/create-history.dto';

@Injectable()
export class HistoryService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, createHistoryDto: CreateHistoryDto) {
    const recipe = await this.prisma.recipe.findUnique({
      where: { id: createHistoryDto.recipeId },
    });

    if (!recipe) {
      throw new NotFoundException(`Recipe with id ${createHistoryDto.recipeId} not found`);
    }

    const data: {
      userId: number;
      mainDishId?: number;
      secondDishId?: number;
      saladId?: number;
    } = {
      userId,
    };

    switch (createHistoryDto.type) {
      case RecipeType.MAIN:
        data.mainDishId = createHistoryDto.recipeId;
        break;
      case RecipeType.SECOND:
        data.secondDishId = createHistoryDto.recipeId;
        break;
      case RecipeType.SALAD:
        data.saladId = createHistoryDto.recipeId;
        break;
    }

    return this.prisma.history.create({
      data,
      include: {
        mainDish: true,
        secondDish: true,
        saladDish: true,
      },
    });
  }

  async findAll(userId: number) {
    return this.prisma.history.findMany({
      where: { userId },
      include: {
        mainDish: true,
        secondDish: true,
        saladDish: true,
      },
      orderBy: { date: 'desc' },
    });
  }

  async remove(userId: number, id: number) {
    const history = await this.prisma.history.findUnique({
      where: { id },
    });

    if (!history) {
      throw new NotFoundException(`History entry with id ${id} not found`);
    }

    if (history.userId !== userId) {
      throw new ForbiddenException('You can only delete your own history entries');
    }

    return this.prisma.history.delete({
      where: { id },
    });
  }
}

