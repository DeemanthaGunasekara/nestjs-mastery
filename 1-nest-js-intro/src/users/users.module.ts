import { Module } from "@nestjs/common";
import { UsersController } from "./user.controller.js";

@Module({
    controllers: [UsersController],
})
export class UsersModule {  

    
}