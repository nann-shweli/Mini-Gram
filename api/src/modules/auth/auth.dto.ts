import { IsEmail, IsString, Length, Matches } from "class-validator";
export class RegisterDto {
	@IsEmail() email!: string;
	@Matches(/^[a-z0-9_]{3,30}$/) username!: string;
	@IsString() @Length(8, 72) password!: string;
}
export class LoginDto {
	@IsEmail() email!: string;
	@IsString() password!: string;
}
export class RefreshDto {
	@IsString() refreshToken!: string;
}
