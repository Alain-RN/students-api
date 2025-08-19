import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { Student } from '../students/student.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class AuthService {
  constructor(
    private jwt: JwtService,
    @InjectRepository(Student) private repo: Repository<Student>
  ) {}

  async login(email: string) {
    const student = await this.repo.findOne({ where: { email } });
    if (!student) return null;

    const payload = { sub: student.id, email: student.email };
    return { access_token: this.jwt.sign(payload) };
  }
}
