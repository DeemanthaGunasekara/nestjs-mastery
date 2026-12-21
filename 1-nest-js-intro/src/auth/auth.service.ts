import { Injectable, Inject, forwardRef } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class AuthService {
constructor(
  @Inject(forwardRef(() => UsersService))
  private readonly usersService: import('../users/users.service.js').UsersService,
) {}
    isAuthenticated: Boolean = false;


    login(email: string, password: string) {
        const user = this.usersService.users.find(u => u.email === email && u.password === password);
        if (user) {
            this.isAuthenticated = true;
            return 'My Token';
        }
        return 'Invalid credentials';
    }
}
