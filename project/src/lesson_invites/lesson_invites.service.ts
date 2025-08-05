import { Injectable } from '@nestjs/common';
import { CreateLessonInviteDto } from './dto/create-lesson_invite.dto';
import { UpdateLessonInviteDto } from './dto/update-lesson_invite.dto';
import { LessonInvite } from './entities/lesson_invite.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';
import { BadRequestException } from '@nestjs/common';
import { Not } from 'typeorm';
import { format } from 'date-fns';

@Injectable()
export class LessonInvitesService {
  constructor(
      @InjectRepository(LessonInvite)
      private readonly lessonRepo: Repository<LessonInvite>,
    ) {}
 
 
 
 
    async create(data: CreateLessonInviteDto) {
      console.log(data);
  
    const existingInvite = await this.lessonRepo.findOne({
    where: {
      teacher_id: data.teacher_id,
      student_id: data.student_id,
      scheduled_at: data.scheduled_at,
    },
  });

  if (existingInvite) {
    throw new BadRequestException('המורה כבר שלח הזמנה לתלמיד הזה בשעה הזאת');
  }
 
  
  
    const newInvite=this.lessonRepo.create({
    teacher_id:data.teacher_id,
    student_id:data.student_id,
    status:data.status,
    scheduled_at :data.scheduled_at
    
  });
  const formattedDate = format(new Date(), 'dd/MM/yyyy HH:mm');
   const logMessage = `[${formattedDate}] הזמנה נשלחה: תז של המורה ${data.teacher_id}, תז של התלמיד ${data.student_id}\n`;
   fs.appendFile('log.txt', logMessage, (err) => {
  if (err) {
    console.error('❌ שגיאה בכתיבת הךוג:', err);
  }
});
  return await this.lessonRepo.save(newInvite);
      

}
  

  findAll() {
    return this.lessonRepo.find({
      relations: ['teacher'],
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} lessonInvite`;
  }

async update(id: number, data: UpdateLessonInviteDto) {
  const invite = await this.lessonRepo.findOneBy({ id });
  if (!invite) throw new BadRequestException('ההזמנה לא נמצאה');

  if (data.status === 1) {
    await this.lessonRepo.update(
      {
        student_id: invite.student_id,
        scheduled_at: invite.scheduled_at,
        id: Not(invite.id),
      },
      { status: 2 }
    );
  const formattedDate = format(new Date(), 'dd/MM/yyyy HH:mm');
  const action = data.status === 1 ? 'אושרה' : data.status === 2 ? 'נדחתה' : 'עודכנה';
    const logMessage = `[${formattedDate}] הזמנה ${action}: תז של המורה ${invite.teacher_id}, תז של התלמיד ${invite.student_id}\n`;
  fs.appendFile('log.txt', logMessage, (err) => {
  if (err) {
    console.error('❌ שגיאה בכתיבת הךוג:', err);
  }
})
  }

  // תמיד מעדכנים את ההזמנה עצמה
  return this.lessonRepo.update(id, data);
}

  remove(id: number) {
    return `This action removes a #${id} lessonInvite`;
  }
}
