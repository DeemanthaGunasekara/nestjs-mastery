import { Module ,forwardRef} from "@nestjs/common";
import { UsersController } from "./users.controller.js";
import { UsersService } from "./users.service.js";
import { AuthModule } from "../auth/auth.module.js";
import { User } from "./user.entity.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Profile } from "../profile/profile.entity.js";

@Module({
    controllers: [UsersController],
    providers: [UsersService],
    imports:[TypeOrmModule.forFeature([User,Profile])],
    exports: [UsersService]
})
export class UsersModule {  

    
}