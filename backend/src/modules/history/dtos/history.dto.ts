import { ApiProperty } from '@nestjs/swagger';
import { RecipeDto } from '../../recipes/dtos/recipe.dto';

export class HistoryDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 1 })
  userId: number;

  @ApiProperty({ format: 'date-time' })
  date: Date;

  @ApiProperty({ nullable: true, type: RecipeDto })
  mainDish: RecipeDto | null;

  @ApiProperty({ nullable: true, type: RecipeDto })
  secondDish: RecipeDto | null;

  @ApiProperty({ nullable: true, type: RecipeDto })
  saladDish: RecipeDto | null;
}

