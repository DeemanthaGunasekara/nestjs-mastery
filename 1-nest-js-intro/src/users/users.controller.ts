import { Controller, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { ParseIntPipe , DefaultValuePipe, ParseBoolPipe } from "@nestjs/common";
import { Body, ValidationPipe } from "@nestjs/common";
import { CreateUserDto } from "./dtos/create-user.dto.js";
import { Delete } from "@nestjs/common";


//http://localhost:3000/users

@Controller("users")
export class UsersController {
    constructor(private usersService: UsersService) {
        
    }


    @Get()
    getUsers()       
            {
                return this.usersService.getAllUsers();
            }
        
        
        
    
//http://localhost:3000/users/101
   

//http://localhost:3000/users
    @Post()
    createUser(@Body() user: CreateUserDto) {
       return this.usersService.createUser(user);
    }
     
    @Patch()
    updateUser() {
        
    }

    @Delete(':id')
    public deleteUser(@Param('id',ParseIntPipe)id:number){
            this.usersService.deleteUser(id)


    }

}