import { Controller, Get, Post } from "@nestjs/common";

//http://localhost:3000/users

@Controller("users")
export class UsersController {
    @Get()
    getUsers() {
        return 'made get request to /users';
    }

    @Post()
    createUser() {
        return 'made post request to /users';
    }
            

}