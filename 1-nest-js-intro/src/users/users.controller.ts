import { Controller, Get, Param, Post, Query } from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { ParseIntPipe , DefaultValuePipe} from "@nestjs/common";

//http://localhost:3000/users

@Controller("users")
export class UsersController {
    usersService: UsersService;

    constructor() {
        this.usersService = new UsersService();
    }


    @Get()
    getUsers(@Query('limit',new DefaultValuePipe(10),ParseIntPipe) limit: number, @Query('page',new DefaultValuePipe(1),ParseIntPipe) page: number) {
        console.log('limit:', limit, 'page:', page);
        
        
        return this.usersService.getAllUsers();
    }
//http://localhost:3000/users/101
    @Get(':id')
    getUserById(@Param('id',ParseIntPipe) id: any) {
        return this.usersService.getUserById(id);
    }

//http://localhost:3000/users
    @Post()
    createUser() {
        // harded user ususally request come with data in above line
        const user = {id: 3, name: 'jane', age: 32, gender: 'female', isMarried: true};
        return this.usersService.createUser(user);
        
    }
            

}