import { ExecutionContext } from "@nestjs/common";
declare const JwtAuthGuard_base: any;
export declare class JwtAuthGuard extends JwtAuthGuard_base {
	handleRequest<TUser = unknown>(err: unknown, user: TUser): TUser;
}
export type AuthUser = {
	id: string;
	email: string;
	username: string;
};
export declare const getAuthUser: (context: ExecutionContext) => AuthUser;
export {};
