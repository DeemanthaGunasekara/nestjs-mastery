import { IsInt, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { User } from "../../users/user.entity.js";

export class CreateTweetDto{
    @IsNotEmpty()
    @IsString()
    text:string;

    @IsOptional()
    image?: string;

    @IsNotEmpty()
    @IsInt()
    userId: number ;
}