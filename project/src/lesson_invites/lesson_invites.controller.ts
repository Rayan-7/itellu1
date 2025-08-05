import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LessonInvitesService } from './lesson_invites.service';
import { CreateLessonInviteDto } from './dto/create-lesson_invite.dto';
import { UpdateLessonInviteDto } from './dto/update-lesson_invite.dto';

@Controller('lessonInvites')
export class LessonInvitesController {
  constructor(private readonly lessonInvitesService: LessonInvitesService) {}

  @Post()
  create(@Body() createLessonInviteDto: CreateLessonInviteDto) {
    return this.lessonInvitesService.create(createLessonInviteDto);
  }

  @Get('')
  findAll() {
    return this.lessonInvitesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.lessonInvitesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateLessonInviteDto: UpdateLessonInviteDto) {
    return this.lessonInvitesService.update(+id, updateLessonInviteDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lessonInvitesService.remove(+id);
  }
}
