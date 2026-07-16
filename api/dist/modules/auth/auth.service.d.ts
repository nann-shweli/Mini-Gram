import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "../../platform/prisma.service";
import { LoginDto, RegisterDto } from "./auth.dto";
type TokenPair = {
	accessToken: string;
	refreshToken: string;
};
export declare class AuthService {
	private readonly prisma;
	private readonly jwt;
	constructor(prisma: PrismaService, jwt: JwtService);
	register(dto: RegisterDto): Promise<TokenPair>;
	login(dto: LoginDto): Promise<TokenPair>;
	refresh(refreshToken: string): Promise<TokenPair>;
	logout(refreshToken: string): Promise<void>;
	private issue;
}
export {};
