declare const JwtStrategy_base: any;
export declare class JwtStrategy extends JwtStrategy_base {
	constructor();
	validate(payload: { sub: string; email: string; username: string }): {
		id: string;
		email: string;
		username: string;
	};
}
export {};
