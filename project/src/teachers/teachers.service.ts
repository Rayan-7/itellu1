import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Teacher } from './entities/teacher.entity';
import { CreateTeacherDto } from './dto/create-teacher.dto';

@Injectable()
export class TeachersService {
  constructor(
    @InjectRepository(Teacher)
    private readonly teacherRepo: Repository<Teacher>,
  ) {}

  create(data: CreateTeacherDto) {
    const teacher = this.teacherRepo.create(data);
    return this.teacherRepo.save(teacher);
  }


  findAll() {
    return this.teacherRepo.find();
  }

  findOne(id: number) {
    return `This action returns a #${id} teacher`;
  }

  /*update(id: number, updateTeacherDto: UpdateTeacherDto) {
    return `This action updates a #${id} teacher`;
  }*/

  remove(id: number) {
    return `This action removes a #${id} teacher`;
  }
}
