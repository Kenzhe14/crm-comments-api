import { IsNotEmpty, IsString, Length, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCommentDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', description: 'UUID задачи' })
  @IsNotEmpty()
  @IsUUID()
  task_id: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'UUID автора' })
  @IsNotEmpty()
  @IsUUID()
  author_id: string;

  @ApiProperty({ example: 'Исправил баг, проверяйте', description: 'Текст от 1 до 1000 символов' })
  @IsNotEmpty()
  @IsString()
  @Length(1, 1000)
  text: string;
}