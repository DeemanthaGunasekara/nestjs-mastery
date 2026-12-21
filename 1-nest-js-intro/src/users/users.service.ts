import { Injectable, Inject,forwardRef } from "@nestjs/common";
import { AuthService } from "../auth/auth.service.js";


@Injectable()
export class UsersService{
constructor(
  @Inject(forwardRef(() => AuthService))
  private readonly authService: import('../auth/auth.service.js').AuthService,
) {}   

      users: {id: number, name: string, email: string, gender: string, isMarried: boolean, password: string}[] = [
        {id: 1, name: 'john', email: 'john@example.com', gender: 'male', isMarried: false, password: 'password123'},
        {id: 2, name: 'smith', email: 'smith@example.com', gender: 'male', isMarried: true, password: 'password456'},
        {id: 3, name: 'jane', email: 'jane@example.com', gender: 'female', isMarried: true, password: 'password789'}
    ]

    getAllUsers() {
        if(this.authService.isAuthenticated) {
            return this.users;
        }
        return 'Unauthorized';
    }

    getUserById(id: Number) {
        return this.users.find(x=>x.id === id);
    }

    createUser(user: {id: number, name: string, email: string, gender: string, isMarried: boolean, password: string}) {
        this.users.push(user);
        
    }

}