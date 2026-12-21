import { IsBoolean, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, MinLength } from "class-validator";
export class CreateUserDto {
    

    @IsString({message: 'Name must be a string'})
    @IsNotEmpty()
    @MinLength(3,{message: 'Name must be at least 3 characters long'})
    firstname: string;

    @IsString({message: 'Name must be a string'})
    @IsNotEmpty()
    @MinLength(3,{message: 'Name must be at least 3 characters long'})
    lastname: string;

    @IsString()
    @IsOptional()
    gender?: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;
    
    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    password: string;

    
}   