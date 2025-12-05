import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsEnum, IsNotEmpty } from 'class-validator';

export enum RecipeType {
  MAIN = 'main',
  SECOND = 'second',
  SALAD = 'salad',
}

export class CreateHistoryDto {
  @ApiProperty({ example: 1, description: 'Recipe ID to add to history' })
  @IsInt()
  @IsNotEmpty()
  recipeId: number;

  @ApiProperty({
    example: 'main',
    enum: RecipeType,
    description: 'Type of dish: main, second, or salad',
  })
  @IsEnum(RecipeType)
  @IsNotEmpty()
  type: RecipeType;
}

