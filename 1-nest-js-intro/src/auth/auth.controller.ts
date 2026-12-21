import { Controller } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { Post, Body } from '@nestjs/common';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post()
    login(@Body() body: { email: string; password: string }) {
        return this.authService.login(body.email, body.password);
    }
}
