import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('comments')
export class Comment {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', description: 'Уникальный ID комментария' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', description: 'ID задачи' })
  @Column({ type: 'uuid' })
  task_id: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', description: 'ID автора' })
  @Column({ type: 'uuid' })
  author_id: string;

  @ApiProperty({ example: 'Текст комментария', description: 'Содержание (1-1000 символов)' })
  @Column({ type: 'text' })
  text: string;

  @ApiProperty({ description: 'Дата создания' })
  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @ApiProperty({ description: 'Дата обновления' })
  @UpdateDateColumn({ type: 'timestamp' })
  updated_at: Date;
}