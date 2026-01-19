import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comment } from './entities/comment.entity';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment)
    private readonly commentRepository: Repository<Comment>,
  ) {}

  async create(createCommentDto: CreateCommentDto): Promise<Comment> {
    const comment = this.commentRepository.create(createCommentDto);
    return await this.commentRepository.save(comment);
  }

  async findAllByTask(taskId: string): Promise<Comment[]> {
    return await this.commentRepository.find({
      where: { task_id: taskId },
      order: { created_at: 'DESC' }, // Бизнес-правило 3: Новые первыми
    });
  }

  async findOne(id: string): Promise<Comment> {
    const comment = await this.commentRepository.findOne({ where: { id } });
    if (!comment) {
      throw new NotFoundException(`Comment with ID ${id} not found`);
    }
    return comment;
  }

  async update(id: string, updateCommentDto: UpdateCommentDto): Promise<Comment> {
    const comment = await this.findOne(id);

    // Бизнес-правило 1: Только автор может редактировать
    if (comment.author_id !== updateCommentDto.author_id) {
      throw new ForbiddenException('You can only edit your own comments');
    }

    comment.text = updateCommentDto.text;
    return await this.commentRepository.save(comment);
  }

  async remove(id: string, authorId: string): Promise<void> {
    const comment = await this.findOne(id);

    // Бизнес-правило 1: Только автор может удалять
    if (comment.author_id !== authorId) {
      throw new ForbiddenException('You can only delete your own comments');
    }

    await this.commentRepository.remove(comment);
  }
}