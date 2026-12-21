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
        
        return 'Invalid credentials';
    }
}
