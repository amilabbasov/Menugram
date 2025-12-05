import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiBearerAuth,
  ApiBody,
  ApiParam,
  getSchemaPath,
  ApiExtraModels,
} from '@nestjs/swagger';
import { HistoryService } from './history.service';
import { CreateHistoryDto } from './dtos/create-history.dto';
import { HistoryDto } from './dtos/history.dto';
import { GetUser } from '../../common/decorators/get-user.decorator';
import { RecipeDto } from '../recipes/dtos/recipe.dto';

@ApiTags('History')
@ApiExtraModels(HistoryDto, RecipeDto)
@Controller('history')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class HistoryController {
  constructor(private readonly historyService: HistoryService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add a recipe to cooking history' })
  @ApiBody({ type: CreateHistoryDto })
  @ApiOkResponse({
    description: 'Recipe added to history',
    schema: { $ref: getSchemaPath(HistoryDto) },
  })
  create(@GetUser() user: { id: number }, @Body() createHistoryDto: CreateHistoryDto) {
    return this.historyService.create(user.id, createHistoryDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all cooking history for current user' })
  @ApiOkResponse({
    description: 'List of cooking history',
    schema: {
      type: 'array',
      items: { $ref: getSchemaPath(HistoryDto) },
    },
  })
  findAll(@GetUser() user: { id: number }) {
    return this.historyService.findAll(user.id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a cooking history entry by id' })
  @ApiParam({ name: 'id', type: 'integer', description: 'History entry ID' })
  @ApiOkResponse({
    description: 'History entry deleted successfully',
    schema: { $ref: getSchemaPath(HistoryDto) },
  })
  remove(@GetUser() user: { id: number }, @Param('id', ParseIntPipe) id: number) {
    return this.historyService.remove(user.id, id);
  }
}

