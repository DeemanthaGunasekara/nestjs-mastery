import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService) {}
    login(email: string, password: string) {
        const user = this.usersService.users.find(u => u.email === email && u.password === password);
        if (user) {
            return 'My Token';
        }
        return 'Invalid credentials';
    }
}
