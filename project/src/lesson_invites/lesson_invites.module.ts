import { Module } from '@nestjs/common';
import { LessonInvitesService } from './lesson_invites.service';
import { LessonInvitesController } from './lesson_invites.controller';
import { LessonInvite } from './entities/lesson_invite.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
@Module({
  imports: [TypeOrmModule.forFeature([LessonInvite])],
  controllers: [LessonInvitesController],
  providers: [LessonInvitesService],
})
export class LessonInvitesModule {}
