import { 
  Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseUUIDPipe 
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { Comment } from './entities/comment.entity';

@ApiTags('Comments')
@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  @ApiOperation({ summary: 'Создать комментарий' })
  @ApiResponse({ status: 201, description: 'Комментарий создан', type: Comment })
  create(@Body() createCommentDto: CreateCommentDto) {
    return this.commentsService.create(createCommentDto);
  }

  @Get()
  @ApiOperation({ summary: 'Получить список комментариев к задаче' })
  @ApiQuery({ name: 'task_id', required: true, description: 'ID задачи' })
  @ApiResponse({ status: 200, type: [Comment] })
  findAll(@Query('task_id', new ParseUUIDPipe()) taskId: string) {
    return this.commentsService.findAllByTask(taskId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить один комментарий' })
  @ApiResponse({ status: 200, type: Comment })
  @ApiResponse({ status: 404, description: 'Комментарий не найден' })
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.commentsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Редактировать комментарий' })
  @ApiResponse({ status: 200, type: Comment })
  @ApiResponse({ status: 403, description: 'Нет прав на редактирование' })
  update(
    @Param('id', new ParseUUIDPipe()) id: string, 
    @Body() updateCommentDto: UpdateCommentDto
  ) {
    return this.commentsService.update(id, updateCommentDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить комментарий' })
  @ApiResponse({ status: 200, description: 'Комментарий удален' })
  @ApiResponse({ status: 403, description: 'Нет прав на удаление' })
  remove(
    @Param('id', new ParseUUIDPipe()) id: string,
    // В реальном проекте author_id берем из req.user, здесь имитируем передачу
    @Body('author_id', new ParseUUIDPipe()) authorId: string 
  ) {
    return this.commentsService.remove(id, authorId);
  }
}