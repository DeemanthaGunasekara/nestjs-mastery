import { Injectable, Inject,forwardRef } from "@nestjs/common";
import { AuthService } from "../auth/auth.service.js";
import { User } from "./user.entity.js";
import { Repository } from "typeorm";
import { inject } from "vitest";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateUserDto } from "./dtos/create-user.dto.js";


@Injectable()
export class UsersService{
constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
){}     

    getAllUsers() {
        return this.userRepository.find();
        
    }   

    public async createUser(userDto: CreateUserDto) {
        //validate if user exits, then not insert 
        const user = await this.userRepository.findOne({
            where: { email: userDto.email }
        });

        // return error

        if (user) {
            return 'User with this email already exists';
        }

        //if not create user and return success message
        const newUser = this.userRepository.create(userDto);
        await this.userRepository.save(newUser);
        return 'User created successfully';
    }

}