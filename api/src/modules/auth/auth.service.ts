import {
	ConflictException,
	Injectable,
	UnauthorizedException
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as argon2 from "argon2";
import { PrismaService } from "../../platform/prisma.service";
import { LoginDto, RegisterDto } from "./auth.dto";

type TokenPair = { accessToken: string; refreshToken: string };
@Injectable()
export class AuthService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly jwt: JwtService
	) {}
	async register(dto: RegisterDto) {
		const email = dto.email.toLowerCase();
		const username = dto.username.toLowerCase();
		const exists = await this.prisma.user.findFirst({
			where: { OR: [{ email }, { username }] }
		});
		if (exists)
			throw new ConflictException("Email or username is already in use");
		const user = await this.prisma.user.create({
			data: {
				email,
				username,
				passwordHash: await argon2.hash(dto.password),
				profile: { create: {} }
			}
		});
		return this.issue(user);
	}
	async login(dto: LoginDto) {
		const user = await this.prisma.user.findUnique({
			where: { email: dto.email.toLowerCase() }
		});
		if (
			!user ||
			!user.isActive ||
			!(await argon2.verify(user.passwordHash, dto.password))
		)
			throw new UnauthorizedException("Invalid credentials");
		return this.issue(user);
	}
	async refresh(refreshToken: string) {
		try {
			const payload = await this.jwt.verifyAsync<{ sub: string; sid: string }>(
				refreshToken,
				{ secret: process.env.JWT_REFRESH_SECRET }
			);
			const session = await this.prisma.session.findUnique({
				where: { id: payload.sid },
				include: { user: true }
			});
			if (
				!session ||
				session.userId !== payload.sub ||
				session.expiresAt < new Date() ||
				!(await argon2.verify(session.tokenHash, refreshToken))
			)
				throw new UnauthorizedException();
			await this.prisma.session.delete({ where: { id: session.id } });
			return this.issue(session.user);
		} catch {
			throw new UnauthorizedException("Invalid refresh token");
		}
	}
	async logout(refreshToken: string) {
		try {
			const { sid } = await this.jwt.verifyAsync<{ sid: string }>(
				refreshToken,
				{ secret: process.env.JWT_REFRESH_SECRET }
			);
			await this.prisma.session.deleteMany({ where: { id: sid } });
		} catch {
			/* logout is idempotent */
		}
	}
	private async issue(user: {
		id: string;
		email: string;
		username: string;
	}): Promise<TokenPair> {
		const accessToken = await this.jwt.signAsync(
			{ sub: user.id, email: user.email, username: user.username },
			{ secret: process.env.JWT_ACCESS_SECRET, expiresIn: "15m" }
		);
		const session = await this.prisma.session.create({
			data: {
				userId: user.id,
				tokenHash: "pending",
				expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
			}
		});
		const refreshToken = await this.jwt.signAsync(
			{ sub: user.id, sid: session.id },
			{ secret: process.env.JWT_REFRESH_SECRET, expiresIn: "30d" }
		);
		await this.prisma.session.update({
			where: { id: session.id },
			data: { tokenHash: await argon2.hash(refreshToken) }
		});
		return { accessToken, refreshToken };
	}
}
