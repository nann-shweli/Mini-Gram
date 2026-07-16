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
exports.SocialService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../platform/prisma.service");
const postInclude = {
	author: {
		select: {
			id: true,
			username: true,
			profile: { select: { avatarKey: true, displayName: true } }
		}
	},
	media: { orderBy: { sortOrder: "asc" } },
	_count: { select: { likes: true, comments: true } }
};
let SocialService = class SocialService {
	prisma;
	constructor(prisma) {
		this.prisma = prisma;
	}
	feed(cursor) {
		return this.prisma.post.findMany({
			take: 20,
			...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
			where: { deletedAt: null, isArchived: false },
			orderBy: [{ createdAt: "desc" }, { id: "desc" }],
			include: postInclude
		});
	}
	async createPost(userId, dto) {
		if (!dto.media.length || dto.media.length > 10)
			throw new common_1.BadRequestException(
				"A post needs 1 to 10 media items"
			);
		return this.prisma.post.create({
			data: {
				authorId: userId,
				caption: dto.caption,
				media: {
					create: dto.media.map((media, sortOrder) => ({ ...media, sortOrder }))
				}
			},
			include: postInclude
		});
	}
	async deletePost(userId, postId) {
		const post = await this.prisma.post.findUnique({ where: { id: postId } });
		if (!post) throw new common_1.NotFoundException("Post not found");
		if (post.authorId !== userId) throw new common_1.ForbiddenException();
		await this.prisma.post.update({
			where: { id: postId },
			data: { deletedAt: new Date() }
		});
	}
	async like(userId, postId) {
		await this.requirePost(postId);
		await this.prisma.like.upsert({
			where: { userId_postId: { userId, postId } },
			create: { userId, postId },
			update: {}
		});
		return { liked: true };
	}
	async unlike(userId, postId) {
		await this.prisma.like.deleteMany({ where: { userId, postId } });
		return { liked: false };
	}
	comments(postId) {
		return this.prisma.comment.findMany({
			where: { postId, deletedAt: null },
			orderBy: { createdAt: "asc" },
			include: { author: { select: { username: true, profile: true } } }
		});
	}
	async comment(userId, postId, dto) {
		await this.requirePost(postId);
		return this.prisma.comment.create({
			data: {
				postId,
				authorId: userId,
				body: dto.body,
				parentId: dto.parentId
			},
			include: { author: { select: { username: true } } }
		});
	}
	async follow(followerId, followingId) {
		if (followerId === followingId)
			throw new common_1.BadRequestException("Cannot follow yourself");
		await this.prisma.follow.upsert({
			where: { followerId_followingId: { followerId, followingId } },
			create: { followerId, followingId },
			update: {}
		});
		return { following: true };
	}
	async unfollow(followerId, followingId) {
		await this.prisma.follow.deleteMany({ where: { followerId, followingId } });
		return { following: false };
	}
	me(userId) {
		return this.prisma.user.findUniqueOrThrow({
			where: { id: userId },
			select: {
				id: true,
				email: true,
				username: true,
				profile: true,
				_count: { select: { posts: true, followers: true, following: true } }
			}
		});
	}
	async updateProfile(userId, dto) {
		return this.prisma.profile.upsert({
			where: { userId },
			create: { userId, ...dto },
			update: dto
		});
	}
	searchUsers(query) {
		return this.prisma.user.findMany({
			where: {
				isActive: true,
				OR: [
					{ username: { contains: query, mode: "insensitive" } },
					{ profile: { displayName: { contains: query, mode: "insensitive" } } }
				]
			},
			take: 20,
			select: { id: true, username: true, profile: true }
		});
	}
	conversations(userId) {
		return this.prisma.conversation.findMany({
			where: { members: { some: { userId } } },
			orderBy: { updatedAt: "desc" },
			include: {
				members: {
					include: { user: { select: { username: true, profile: true } } }
				},
				messages: { take: 1, orderBy: { createdAt: "desc" } }
			}
		});
	}
	async messages(userId, conversationId) {
		await this.member(userId, conversationId);
		return this.prisma.message.findMany({
			where: { conversationId, deletedAt: null },
			orderBy: { createdAt: "desc" },
			take: 50,
			include: { sender: { select: { username: true } } }
		});
	}
	async sendMessage(userId, conversationId, dto) {
		await this.member(userId, conversationId);
		if (!dto.body && !dto.mediaKey)
			throw new common_1.BadRequestException(
				"Message body or media is required"
			);
		return this.prisma.$transaction(async (tx) => {
			const message = await tx.message.create({
				data: { conversationId, senderId: userId, ...dto }
			});
			await tx.conversation.update({
				where: { id: conversationId },
				data: { updatedAt: new Date() }
			});
			return message;
		});
	}
	async requirePost(id) {
		const post = await this.prisma.post.findFirst({
			where: { id, deletedAt: null }
		});
		if (!post) throw new common_1.NotFoundException("Post not found");
		return post;
	}
	async member(userId, conversationId) {
		const result = await this.prisma.conversationMember.findUnique({
			where: { conversationId_userId: { conversationId, userId } }
		});
		if (!result)
			throw new common_1.ForbiddenException("Not a conversation member");
		return result;
	}
};
exports.SocialService = SocialService;
exports.SocialService = SocialService = __decorate(
	[
		(0, common_1.Injectable)(),
		__metadata("design:paramtypes", [prisma_service_1.PrismaService])
	],
	SocialService
);
//# sourceMappingURL=social.service.js.map
