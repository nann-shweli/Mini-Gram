import {
	ExecutionContext,
	Injectable,
	UnauthorizedException
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
@Injectable()
export class JwtAuthGuard extends AuthGuard("jwt") {
	handleRequest<TUser = unknown>(err: unknown, user: TUser): TUser {
		if (err || !user) throw err ?? new UnauthorizedException();
		return user;
	}
}
export type AuthUser = { id: string; email: string; username: string };
export const getAuthUser = (context: ExecutionContext) =>
	context.switchToHttp().getRequest<{ user: AuthUser }>().user;
