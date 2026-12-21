import { Module ,forwardRef} from "@nestjs/common";
import { UsersController } from "./users.controller.js";
import { UsersService } from "./users.service.js";
import { AuthModule } from "../auth/auth.module.js";
import { User } from "./user.entity.js";
import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
    controllers: [UsersController],
    providers: [UsersService],
    imports:[TypeOrmModule.forFeature([User])],
    exports: [UsersService]
})
export class UsersModule {  

    
}