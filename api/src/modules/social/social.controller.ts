import {
	Body,
	Controller,
	Delete,
	Get,
	Param,
	Patch,
	Post,
	Query,
	Req,
	UseGuards
} from "@nestjs/common";
import { JwtAuthGuard } from "../../common/auth/jwt-auth.guard";
import {
	CreateCommentDto,
	CreateMessageDto,
	CreatePostDto,
	UpdateProfileDto
} from "./social.dto";
import { SocialService } from "./social.service";
type RequestWithUser = { user: { id: string } };
@Controller()
@UseGuards(JwtAuthGuard)
export class SocialController {
	constructor(private readonly social: SocialService) {}
	@Get("feed") feed(@Query("cursor") cursor?: string) {
		return this.social.feed(cursor);
	}
	@Post("posts") createPost(
		@Req() r: RequestWithUser,
		@Body() dto: CreatePostDto
	) {
		return this.social.createPost(r.user.id, dto);
	}
	@Delete("posts/:postId") deletePost(
		@Req() r: RequestWithUser,
		@Param("postId") id: string
	) {
		return this.social.deletePost(r.user.id, id);
	}
	@Post("posts/:postId/likes") like(
		@Req() r: RequestWithUser,
		@Param("postId") id: string
	) {
		return this.social.like(r.user.id, id);
	}
	@Delete("posts/:postId/likes") unlike(
		@Req() r: RequestWithUser,
		@Param("postId") id: string
	) {
		return this.social.unlike(r.user.id, id);
	}
	@Get("posts/:postId/comments") comments(@Param("postId") id: string) {
		return this.social.comments(id);
	}
	@Post("posts/:postId/comments") comment(
		@Req() r: RequestWithUser,
		@Param("postId") id: string,
		@Body() dto: CreateCommentDto
	) {
		return this.social.comment(r.user.id, id, dto);
	}
	@Get("users/me") me(@Req() r: RequestWithUser) {
		return this.social.me(r.user.id);
	}
	@Patch("users/me/profile") profile(
		@Req() r: RequestWithUser,
		@Body() dto: UpdateProfileDto
	) {
		return this.social.updateProfile(r.user.id, dto);
	}
	@Get("users/search") search(@Query("q") q = "") {
		return this.social.searchUsers(q);
	}
	@Post("users/:userId/follow") follow(
		@Req() r: RequestWithUser,
		@Param("userId") id: string
	) {
		return this.social.follow(r.user.id, id);
	}
	@Delete("users/:userId/follow") unfollow(
		@Req() r: RequestWithUser,
		@Param("userId") id: string
	) {
		return this.social.unfollow(r.user.id, id);
	}
	@Get("conversations") conversations(@Req() r: RequestWithUser) {
		return this.social.conversations(r.user.id);
	}
	@Get("conversations/:conversationId/messages") messages(
		@Req() r: RequestWithUser,
		@Param("conversationId") id: string
	) {
		return this.social.messages(r.user.id, id);
	}
	@Post("conversations/:conversationId/messages") send(
		@Req() r: RequestWithUser,
		@Param("conversationId") id: string,
		@Body() dto: CreateMessageDto
	) {
		return this.social.sendMessage(r.user.id, id, dto);
	}
}
