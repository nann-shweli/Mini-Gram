import { PrismaService } from "../../platform/prisma.service";
import {
	CreateCommentDto,
	CreateMessageDto,
	CreatePostDto,
	UpdateProfileDto
} from "./social.dto";
export declare class SocialService {
	private readonly prisma;
	constructor(prisma: PrismaService);
	feed(cursor?: string): any;
	createPost(userId: string, dto: CreatePostDto): Promise<any>;
	deletePost(userId: string, postId: string): Promise<void>;
	like(
		userId: string,
		postId: string
	): Promise<{
		liked: boolean;
	}>;
	unlike(
		userId: string,
		postId: string
	): Promise<{
		liked: boolean;
	}>;
	comments(postId: string): any;
	comment(userId: string, postId: string, dto: CreateCommentDto): Promise<any>;
	follow(
		followerId: string,
		followingId: string
	): Promise<{
		following: boolean;
	}>;
	unfollow(
		followerId: string,
		followingId: string
	): Promise<{
		following: boolean;
	}>;
	me(userId: string): any;
	updateProfile(userId: string, dto: UpdateProfileDto): Promise<any>;
	searchUsers(query: string): any;
	conversations(userId: string): any;
	messages(userId: string, conversationId: string): Promise<any>;
	sendMessage(
		userId: string,
		conversationId: string,
		dto: CreateMessageDto
	): Promise<any>;
	private requirePost;
	private member;
}
