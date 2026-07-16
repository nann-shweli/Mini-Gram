import { AuthService } from "./auth.service";
import { LoginDto, RefreshDto, RegisterDto } from "./auth.dto";
export declare class AuthController {
	private readonly auth;
	constructor(auth: AuthService);
	register(dto: RegisterDto): Promise<{
		accessToken: string;
		refreshToken: string;
	}>;
	login(dto: LoginDto): Promise<{
		accessToken: string;
		refreshToken: string;
	}>;
	refresh(dto: RefreshDto): Promise<{
		accessToken: string;
		refreshToken: string;
	}>;
	logout(dto: RefreshDto): Promise<void>;
	me(request: { user: unknown }): unknown;
}
