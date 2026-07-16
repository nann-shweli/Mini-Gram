import {
	BadRequestException,
	ForbiddenException,
	Injectable,
	NotFoundException
} from "@nestjs/common";
import { PrismaService } from "../../platform/prisma.service";
import {
	CreateCommentDto,
	CreateMessageDto,
	CreatePostDto,
	UpdateProfileDto
} from "./social.dto";

const postInclude = {
	author: {
		select: {
			id: true,
			username: true,
			profile: { select: { avatarKey: true, displayName: true } }
		}
	},
	media: { orderBy: { sortOrder: "asc" as const } },
	_count: { select: { likes: true, comments: true } }
};
@Injectable()
export class SocialService {
	constructor(private readonly prisma: PrismaService) {}
	feed(cursor?: string) {
		return this.prisma.post.findMany({
			take: 20,
			...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
			where: { deletedAt: null, isArchived: false },
			orderBy: [{ createdAt: "desc" }, { id: "desc" }],
			include: postInclude
		});
	}
	async createPost(userId: string, dto: CreatePostDto) {
		if (!dto.media.length || dto.media.length > 10)
			throw new BadRequestException("A post needs 1 to 10 media items");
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
	async deletePost(userId: string, postId: string) {
		const post = await this.prisma.post.findUnique({ where: { id: postId } });
		if (!post) throw new NotFoundException("Post not found");
		if (post.authorId !== userId) throw new ForbiddenException();
		await this.prisma.post.update({
			where: { id: postId },
			data: { deletedAt: new Date() }
		});
	}
	async like(userId: string, postId: string) {
		await this.requirePost(postId);
		await this.prisma.like.upsert({
			where: { userId_postId: { userId, postId } },
			create: { userId, postId },
			update: {}
		});
		return { liked: true };
	}
	async unlike(userId: string, postId: string) {
		await this.prisma.like.deleteMany({ where: { userId, postId } });
		return { liked: false };
	}
	comments(postId: string) {
		return this.prisma.comment.findMany({
			where: { postId, deletedAt: null },
			orderBy: { createdAt: "asc" },
			include: { author: { select: { username: true, profile: true } } }
		});
	}
	async comment(userId: string, postId: string, dto: CreateCommentDto) {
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
	async follow(followerId: string, followingId: string) {
		if (followerId === followingId)
			throw new BadRequestException("Cannot follow yourself");
		await this.prisma.follow.upsert({
			where: { followerId_followingId: { followerId, followingId } },
			create: { followerId, followingId },
			update: {}
		});
		return { following: true };
	}
	async unfollow(followerId: string, followingId: string) {
		await this.prisma.follow.deleteMany({ where: { followerId, followingId } });
		return { following: false };
	}
	me(userId: string) {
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
	async updateProfile(userId: string, dto: UpdateProfileDto) {
		return this.prisma.profile.upsert({
			where: { userId },
			create: { userId, ...dto },
			update: dto
		});
	}
	searchUsers(query: string) {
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
	conversations(userId: string) {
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
	async messages(userId: string, conversationId: string) {
		await this.member(userId, conversationId);
		return this.prisma.message.findMany({
			where: { conversationId, deletedAt: null },
			orderBy: { createdAt: "desc" },
			take: 50,
			include: { sender: { select: { username: true } } }
		});
	}
	async sendMessage(
		userId: string,
		conversationId: string,
		dto: CreateMessageDto
	) {
		await this.member(userId, conversationId);
		if (!dto.body && !dto.mediaKey)
			throw new BadRequestException("Message body or media is required");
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
	private async requirePost(id: string) {
		const post = await this.prisma.post.findFirst({
			where: { id, deletedAt: null }
		});
		if (!post) throw new NotFoundException("Post not found");
		return post;
	}
	private async member(userId: string, conversationId: string) {
		const result = await this.prisma.conversationMember.findUnique({
			where: { conversationId_userId: { conversationId, userId } }
		});
		if (!result) throw new ForbiddenException("Not a conversation member");
		return result;
	}
}
