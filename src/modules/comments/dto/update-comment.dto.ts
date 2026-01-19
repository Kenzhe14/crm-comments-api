import { IsNotEmpty, IsString, Length, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateCommentDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'UUID автора (для проверки прав)' })
  @IsNotEmpty()
  @IsUUID()
  author_id: string;

  @ApiProperty({ example: 'Обновленный текст', description: 'Новый текст комментария' })
  @IsNotEmpty()
  @IsString()
  @Length(1, 1000)
  text: string;
}