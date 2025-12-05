import { ApiProperty } from '@nestjs/swagger';

export class IngredientItemDto {
  @ApiProperty({ example: 'toyuq filesi' })
  name: string;

  @ApiProperty({ example: '500g' })
  amount: string;
}

export class IngredientsDto {
  @ApiProperty({ example: '3 nəfərlik' })
  servis: string;

  @ApiProperty({ type: IngredientItemDto, isArray: true })
  items: IngredientItemDto[];
}

export class RecipeDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Toyuq qovurma' })
  title: string;

  @ApiProperty({ example: 'main', enum: ['main', 'salad', 'soup'] })
  type: string;

  @ApiProperty({ nullable: true, example: null })
  image: string | null;

  @ApiProperty({ example: 30 })
  timeMinutes: number;

  @ApiProperty({ type: IngredientsDto })
  ingredients: IngredientsDto;

  @ApiProperty({ example: 'Toyuq doğranır. Soğan qovrulur...' })
  steps: string;

  @ApiProperty({ format: 'date-time' })
  createdAt: Date;
}

export class IngredientDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'soğan' })
  name: string;
}


