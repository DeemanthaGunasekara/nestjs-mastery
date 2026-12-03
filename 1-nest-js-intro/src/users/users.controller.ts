import { Controller, Get, Param, Post } from "@nestjs/common";
import { UsersService } from "./users.service.js";

//http://localhost:3000/users

@Controller("users")
export class UsersController {
    @Get()
    getUsers() {
        const usersService = new UsersService();
        return usersService.getAllUsers();
    }
//http://localhost:3000/users/101
    @Get(':id')
    getUserById(@Param('id') id: string) {
        console.log(id);
        const usersService = new UsersService();
        return usersService.getUserById(Number(id));
    }

//http://localhost:3000/users
    @Post()
    createUser() {
        // harded user ususally request come with data in above line
        const user = {id: 3, name: 'jane', age: 32, gender: 'female', isMarried: true};
        const usersService = new UsersService();
        return usersService.createUser(user);
        
    }
            

}