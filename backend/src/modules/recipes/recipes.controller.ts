import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiExtraModels, ApiOkResponse, ApiOperation, ApiQuery, ApiTags, getSchemaPath } from '@nestjs/swagger';
import { RecipesService } from './recipes.service';
import { Public } from '../../common/decorators/public.decorator';
import { RecipeDto, IngredientsDto, IngredientItemDto, IngredientDto } from './dtos/recipe.dto';

@ApiTags('Recipes')
@ApiExtraModels(RecipeDto, IngredientsDto, IngredientItemDto, IngredientDto)
@Controller('recipes')
export class RecipesController {
  constructor(private readonly recipesService: RecipesService) { }

  @Public()
  @Get()
  @ApiOperation({ summary: 'Get recipes (optionally filtered by type)' })
  @ApiQuery({
    name: 'type',
    required: false,
    description: 'Recipe type: main, salad, soup',
  })
  @ApiOkResponse({
    description: 'List of recipes',
    schema: {
      type: 'array',
      items: {
        $ref: getSchemaPath(RecipeDto),
      },
    },
  })
  findAll(@Query('type') type?: string) {
    return this.recipesService.findAll(type);
  }

  @Public()
  @Get('search')
  @ApiOperation({ summary: 'Search recipes by title' })
  @ApiQuery({
    name: 'title',
    required: true,
    description: 'Search term for recipe title',
  })
  @ApiOkResponse({
    description: 'List of recipes matching search query',
    schema: {
      type: 'array',
      items: {
        $ref: getSchemaPath(RecipeDto),
      },
    },
  })
  search(@Query('title') title: string) {
    return this.recipesService.searchByTitle(title);
  }

  @Public()
  @Get('ingredients')
  @ApiOperation({ summary: 'Get all available ingredients with IDs' })
  @ApiOkResponse({
    description: 'List of all ingredients',
    schema: {
      type: 'array',
      items: { $ref: getSchemaPath(IngredientDto) },
    },
  })
  getAllIngredients() {
    return this.recipesService.getAllIngredients();
  }

  @Public()
  @Get('random')
  @ApiOperation({
    summary: 'Get a random recipe (optionally filtered by type and ingredients)',
  })
  @ApiQuery({
    name: 'type',
    required: false,
    description: 'Recipe type: main, salad, soup',
  })
  @ApiQuery({
    name: 'ingredientIds',
    required: false,
    description: 'Comma-separated ingredient IDs to filter by',
    type: String,
  })
  @ApiOkResponse({
    description: 'Random recipe',
    schema: { $ref: getSchemaPath(RecipeDto) },
  })
  findRandom(
    @Query('type') type?: string,
    @Query('ingredientIds') ingredientIdsStr?: string,
  ) {
    const ingredientIds = ingredientIdsStr
      ? ingredientIdsStr.split(',').map((id) => parseInt(id.trim(), 10)).filter((id) => !isNaN(id))
      : undefined;

    return this.recipesService.findRandom(type, ingredientIds);
  }

  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Get single recipe by id' })
  @ApiOkResponse({
    description: 'Recipe',
    schema: { $ref: getSchemaPath(RecipeDto) },
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.recipesService.findOne(id);
  }
}


