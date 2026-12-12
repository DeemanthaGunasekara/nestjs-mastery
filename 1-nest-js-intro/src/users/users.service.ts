import { Injectable } from "@nestjs/common";


@Injectable()
export class UsersService{
      users: {id: number, name: string, email: string, gender: string, isMarried: boolean}[] = [
        {id: 1, name: 'john', email: 'john@example.com', gender: 'male', isMarried: false},
        {id: 2, name: 'smith', email: 'smith@example.com', gender: 'male', isMarried: true},
        {id: 3, name: 'jane', email: 'jane@example.com', gender: 'female', isMarried: true}
    ]

    getAllUsers() {
        return this.users;
    }

    getUserById(id: number) {
        return this.users.find(x=>x.id === id);
    }

    createUser(user: {id: number, name: string, email: string, gender: string, isMarried: boolean}) {
        this.users.push(user);
        
    }

}