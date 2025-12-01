import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ApiExtraModels, ApiOkResponse, ApiOperation, ApiQuery, ApiTags, getSchemaPath } from '@nestjs/swagger';
import { RecipesService } from './recipes.service';
import { Public } from '../../common/decorators/public.decorator';
import { RecipeDto, IngredientsDto, IngredientItemDto } from './dtos/recipe.dto';

@ApiTags('Recipes')
@ApiExtraModels(RecipeDto, IngredientsDto, IngredientItemDto)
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
  @Get('random')
  @ApiOperation({ summary: 'Get a random recipe (optionally filtered by type)' })
  @ApiQuery({
    name: 'type',
    required: false,
    description: 'Recipe type: main, salad, soup',
  })
  @ApiOkResponse({
    description: 'Random recipe',
    schema: { $ref: getSchemaPath(RecipeDto) },
  })
  findRandom(@Query('type') type?: string) {
    return this.recipesService.findRandom(type);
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


