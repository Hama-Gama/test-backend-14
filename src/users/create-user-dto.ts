import { IsEmail, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateUserDTO {
	@IsString()
	@IsOptional()
	firstName: string;
	@IsOptional()
	lastName: string;
	@IsEmail()
	@IsNotEmpty()
	email: string;
	@IsNotEmpty()
	@IsString()
	password: string;
}