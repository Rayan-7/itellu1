import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Teacher } from 'src/teachers/entities/teacher.entity'; 
 @Entity('lesson_invites')
export class LessonInvite {

   
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  teacher_id: number;

  @Column()
  student_id: number;

  @Column({ name: 'scheduled_at' })
  scheduled_at: string;

  @Column()
  status: number;

  @ManyToOne(() => Teacher)
  @JoinColumn({ name: 'teacher_id' })
  teacher: Teacher;

}
