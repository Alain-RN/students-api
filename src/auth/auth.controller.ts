import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() body: { email: string }) {
    const token = await this.authService.login(body.email);
    if (!token) return { message: 'User not found' };
    return token;
  }
}
