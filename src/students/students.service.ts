import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './student.entity';

@Injectable()
export class StudentsService {
  constructor(@InjectRepository(Student) private repo: Repository<Student>) {}

  create(data: { name: string; email: string }) {
    const student = this.repo.create(data);
    return this.repo.save(student);
  }

  findAll() {
    return this.repo.find();
  }

  async update(id: number, data: Partial<Student>) {
    const student = await this.repo.findOne({ where: { id } });
    if (!student) throw new NotFoundException('Student not found');
    Object.assign(student, data);
    return this.repo.save(student);
  }

  async remove(id: number) {
    const student = await this.repo.findOne({ where: { id } });
    if (!student) throw new NotFoundException('Student not found');
    await this.repo.remove(student);
    return { deleted: true };
  }
}
