import { IsEmail, IsNotEmpty, IsOptional, IsString, Min, MinLength } from "class-validator";
export class CreateUserDto {
    id: number;

    @IsString({message: 'Name must be a string'})
    @IsNotEmpty()
    @MinLength(3)
    name: string;

    @IsEmail()
    email: string;

    @IsString({message: 'Gender must be a string'})
    @IsOptional()
    gender?: string;


    isMarried: boolean;
}   