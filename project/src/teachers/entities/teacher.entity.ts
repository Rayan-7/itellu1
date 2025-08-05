import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity('teachers')
export class Teacher {
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    name:string;

    @Column({unique:true})
    email:string;
}
