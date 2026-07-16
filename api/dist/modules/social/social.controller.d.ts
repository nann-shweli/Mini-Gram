import {
	CreateCommentDto,
	CreateMessageDto,
	CreatePostDto,
	UpdateProfileDto
} from "./social.dto";
import { SocialService } from "./social.service";
type RequestWithUser = {
	user: {
		id: string;
	};
};
export declare class SocialController {
	private readonly social;
	constructor(social: SocialService);
	feed(cursor?: string): any;
	createPost(r: RequestWithUser, dto: CreatePostDto): Promise<any>;
	deletePost(r: RequestWithUser, id: string): Promise<void>;
	like(
		r: RequestWithUser,
		id: string
	): Promise<{
		liked: boolean;
	}>;
	unlike(
		r: RequestWithUser,
		id: string
	): Promise<{
		liked: boolean;
	}>;
	comments(id: string): any;
	comment(r: RequestWithUser, id: string, dto: CreateCommentDto): Promise<any>;
	me(r: RequestWithUser): any;
	profile(r: RequestWithUser, dto: UpdateProfileDto): Promise<any>;
	search(q?: string): any;
	follow(
		r: RequestWithUser,
		id: string
	): Promise<{
		following: boolean;
	}>;
	unfollow(
		r: RequestWithUser,
		id: string
	): Promise<{
		following: boolean;
	}>;
	conversations(r: RequestWithUser): any;
	messages(r: RequestWithUser, id: string): Promise<any>;
	send(r: RequestWithUser, id: string, dto: CreateMessageDto): Promise<any>;
}
export {};
