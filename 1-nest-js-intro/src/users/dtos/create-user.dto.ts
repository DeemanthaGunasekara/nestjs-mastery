import { IsBoolean, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, MinLength, MaxLength } from "class-validator";
export class CreateUserDto {
    

   

    @IsEmail()
    @IsNotEmpty()
    email: string;

    
    @IsNotEmpty()
    @MaxLength(24)
    username: string;
    
    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    @MaxLength(100)
    password: string;

    
}   