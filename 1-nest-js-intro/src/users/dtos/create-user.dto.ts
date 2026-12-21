import { IsBoolean, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, MinLength, MaxLength } from "class-validator";
export class CreateUserDto {
    

    @IsString({message: 'Name must be a string'})
    @IsNotEmpty()
    @MinLength(3,{message: 'Name must be at least 3 characters long'})
    @MaxLength(100)
    firstname: string;

    @IsString({message: 'Name must be a string'})
    @IsNotEmpty()
    @MinLength(3,{message: 'Name must be at least 3 characters long'})
    @MaxLength(100)
    lastname: string;

    @IsString()
    @IsOptional()
    @MaxLength(10)
    gender?: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;
    
    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    @MaxLength(100)
    password: string;

    
}   