import { Injectable, Inject,forwardRef } from "@nestjs/common";
import { AuthService } from "../auth/auth.service.js";
import { User } from "./user.entity.js";
import { Repository } from "typeorm";
import { inject } from "vitest";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateUserDto } from "./dtos/create-user.dto.js";
import { Profile } from "../profile/profile.entity.js";


@Injectable()
export class UsersService{
constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,

    @InjectRepository(Profile)
    private profileRepository: Repository<Profile>,

){}     

    getAllUsers() {
        return this.userRepository.find( {
            relations:{
                profile:true
            }
        }    );
        
    }   

    public async createUser(userDto: CreateUserDto) {
        //create profile
        userDto.profile = userDto.profile ?? {};
        

        //create user
        let user = this.userRepository.create(userDto) 

        //set the profile 
      //  user.profile = profile;

        //save the user
        return await this.userRepository.save(user);
    }


    public async deleteUser(id:number){
        //find user with id
        

        //delete user
        await this.userRepository.delete(id);

        //send reponse
        
        return {deleted: true}

        }

        public async FindUserById(id:number){
           return await this.userRepository.findOneBy({id})
        }

        
        


    }

