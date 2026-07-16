"use strict";
var __decorate =
	(this && this.__decorate) ||
	function (decorators, target, key, desc) {
		var c = arguments.length,
			r =
				c < 3
					? target
					: desc === null
						? (desc = Object.getOwnPropertyDescriptor(target, key))
						: desc,
			d;
		if (typeof Reflect === "object" && typeof Reflect.decorate === "function")
			r = Reflect.decorate(decorators, target, key, desc);
		else
			for (var i = decorators.length - 1; i >= 0; i--)
				if ((d = decorators[i]))
					r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
		return (c > 3 && r && Object.defineProperty(target, key, r), r);
	};
var __metadata =
	(this && this.__metadata) ||
	function (k, v) {
		if (typeof Reflect === "object" && typeof Reflect.metadata === "function")
			return Reflect.metadata(k, v);
	};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const argon2 = require("argon2");
const prisma_service_1 = require("../../platform/prisma.service");
let AuthService = class AuthService {
	prisma;
	jwt;
	constructor(prisma, jwt) {
		this.prisma = prisma;
		this.jwt = jwt;
	}
	async register(dto) {
		const email = dto.email.toLowerCase();
		const username = dto.username.toLowerCase();
		const exists = await this.prisma.user.findFirst({
			where: { OR: [{ email }, { username }] }
		});
		if (exists)
			throw new common_1.ConflictException(
				"Email or username is already in use"
			);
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
	async login(dto) {
		const user = await this.prisma.user.findUnique({
			where: { email: dto.email.toLowerCase() }
		});
		if (
			!user ||
			!user.isActive ||
			!(await argon2.verify(user.passwordHash, dto.password))
		)
			throw new common_1.UnauthorizedException("Invalid credentials");
		return this.issue(user);
	}
	async refresh(refreshToken) {
		try {
			const payload = await this.jwt.verifyAsync(refreshToken, {
				secret: process.env.JWT_REFRESH_SECRET
			});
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
				throw new common_1.UnauthorizedException();
			await this.prisma.session.delete({ where: { id: session.id } });
			return this.issue(session.user);
		} catch {
			throw new common_1.UnauthorizedException("Invalid refresh token");
		}
	}
	async logout(refreshToken) {
		try {
			const { sid } = await this.jwt.verifyAsync(refreshToken, {
				secret: process.env.JWT_REFRESH_SECRET
			});
			await this.prisma.session.deleteMany({ where: { id: sid } });
		} catch {}
	}
	async issue(user) {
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
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate(
	[
		(0, common_1.Injectable)(),
		__metadata("design:paramtypes", [
			prisma_service_1.PrismaService,
			jwt_1.JwtService
		])
	],
	AuthService
);
//# sourceMappingURL=auth.service.js.map
