import { IsDate, IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength  } from "class-validator";
export class CreateProfileDto {
        @IsString({message: 'Name must be a string'})
        @IsOptional()
        @MinLength(3,{message: 'Name must be at least 3 characters long'})
        @MaxLength(100)
        firstname?: string;
    
        @IsString({message: 'Name must be a string'})
        @MinLength(3,{message: 'Name must be at least 3 characters long'})
        @MaxLength(100)
        @IsOptional()
        lastname?: string;
    
        @IsString()
        @IsOptional()
        @MaxLength(10)
        gender?: string;

        @IsOptional()
        @IsDate()
        dateofBirth?: Date;

        @IsString()
        @IsOptional()
        bio?: string;

        @IsString()
        @IsOptional()
        profileImage?: string;


}