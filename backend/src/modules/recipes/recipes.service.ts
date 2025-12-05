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

  async getAllIngredients() {
    const recipes = await this.prisma.recipe.findMany({
      select: { ingredients: true },
    });

    const ingredientSet = new Set<string>();

    for (const recipe of recipes) {
      const ingredients = recipe.ingredients as {
        servis?: string;
        items?: Array<{ name: string; amount: string }>;
      };

      if (ingredients?.items) {
        for (const item of ingredients.items) {
          if (item.name) {
            ingredientSet.add(item.name.toLowerCase().trim());
          }
        }
      }
    }

    const sortedIngredients = Array.from(ingredientSet).sort();
    return sortedIngredients.map((name, index) => ({
      id: index + 1,
      name,
    }));
  }

  async findRandom(type?: string, ingredientIds?: number[]) {
    const allRecipes = await this.prisma.recipe.findMany({
      where: type ? { type } : undefined,
    });

    let filteredRecipes = allRecipes;

    if (ingredientIds && ingredientIds.length > 0) {
      const allIngredients = await this.getAllIngredients();
      const ingredientMap = new Map(
        allIngredients.map((ing) => [ing.id, ing.name]),
      );
      const targetNames = ingredientIds
        .map((id) => ingredientMap.get(id))
        .filter((name): name is string => name !== undefined);

      if (targetNames.length === 0) {
        throw new NotFoundException('Invalid ingredient IDs provided');
      }

      filteredRecipes = allRecipes.filter((recipe) => {
        const ingredients = recipe.ingredients as {
          servis?: string;
          items?: Array<{ name: string; amount: string }>;
        };

        if (!ingredients?.items) {
          return false;
        }

        const recipeIngredientNames = ingredients.items.map((item) =>
          item.name.toLowerCase().trim(),
        );

        return targetNames.every((targetName) =>
          recipeIngredientNames.includes(targetName.toLowerCase()),
        );
      });
    }

    if (filteredRecipes.length === 0) {
      throw new NotFoundException(
        type
          ? `No recipes found for type "${type}" with specified ingredients`
          : 'No recipes found with specified ingredients',
      );
    }

    const randomIndex = Math.floor(Math.random() * filteredRecipes.length);
    return filteredRecipes[randomIndex];
  }
}

