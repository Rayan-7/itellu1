import { PartialType } from '@nestjs/mapped-types';
import { CreateLessonInviteDto } from './create-lesson_invite.dto';

export class UpdateLessonInviteDto extends PartialType(CreateLessonInviteDto) {}
