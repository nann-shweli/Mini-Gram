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
var __param =
	(this && this.__param) ||
	function (paramIndex, decorator) {
		return function (target, key) {
			decorator(target, key, paramIndex);
		};
	};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SocialController = void 0;
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../../common/auth/jwt-auth.guard");
const social_dto_1 = require("./social.dto");
const social_service_1 = require("./social.service");
let SocialController = class SocialController {
	social;
	constructor(social) {
		this.social = social;
	}
	feed(cursor) {
		return this.social.feed(cursor);
	}
	createPost(r, dto) {
		return this.social.createPost(r.user.id, dto);
	}
	deletePost(r, id) {
		return this.social.deletePost(r.user.id, id);
	}
	like(r, id) {
		return this.social.like(r.user.id, id);
	}
	unlike(r, id) {
		return this.social.unlike(r.user.id, id);
	}
	comments(id) {
		return this.social.comments(id);
	}
	comment(r, id, dto) {
		return this.social.comment(r.user.id, id, dto);
	}
	me(r) {
		return this.social.me(r.user.id);
	}
	profile(r, dto) {
		return this.social.updateProfile(r.user.id, dto);
	}
	search(q = "") {
		return this.social.searchUsers(q);
	}
	follow(r, id) {
		return this.social.follow(r.user.id, id);
	}
	unfollow(r, id) {
		return this.social.unfollow(r.user.id, id);
	}
	conversations(r) {
		return this.social.conversations(r.user.id);
	}
	messages(r, id) {
		return this.social.messages(r.user.id, id);
	}
	send(r, id, dto) {
		return this.social.sendMessage(r.user.id, id, dto);
	}
};
exports.SocialController = SocialController;
__decorate(
	[
		(0, common_1.Get)("feed"),
		__param(0, (0, common_1.Query)("cursor")),
		__metadata("design:type", Function),
		__metadata("design:paramtypes", [String]),
		__metadata("design:returntype", void 0)
	],
	SocialController.prototype,
	"feed",
	null
);
__decorate(
	[
		(0, common_1.Post)("posts"),
		__param(0, (0, common_1.Req)()),
		__param(1, (0, common_1.Body)()),
		__metadata("design:type", Function),
		__metadata("design:paramtypes", [Object, social_dto_1.CreatePostDto]),
		__metadata("design:returntype", void 0)
	],
	SocialController.prototype,
	"createPost",
	null
);
__decorate(
	[
		(0, common_1.Delete)("posts/:postId"),
		__param(0, (0, common_1.Req)()),
		__param(1, (0, common_1.Param)("postId")),
		__metadata("design:type", Function),
		__metadata("design:paramtypes", [Object, String]),
		__metadata("design:returntype", void 0)
	],
	SocialController.prototype,
	"deletePost",
	null
);
__decorate(
	[
		(0, common_1.Post)("posts/:postId/likes"),
		__param(0, (0, common_1.Req)()),
		__param(1, (0, common_1.Param)("postId")),
		__metadata("design:type", Function),
		__metadata("design:paramtypes", [Object, String]),
		__metadata("design:returntype", void 0)
	],
	SocialController.prototype,
	"like",
	null
);
__decorate(
	[
		(0, common_1.Delete)("posts/:postId/likes"),
		__param(0, (0, common_1.Req)()),
		__param(1, (0, common_1.Param)("postId")),
		__metadata("design:type", Function),
		__metadata("design:paramtypes", [Object, String]),
		__metadata("design:returntype", void 0)
	],
	SocialController.prototype,
	"unlike",
	null
);
__decorate(
	[
		(0, common_1.Get)("posts/:postId/comments"),
		__param(0, (0, common_1.Param)("postId")),
		__metadata("design:type", Function),
		__metadata("design:paramtypes", [String]),
		__metadata("design:returntype", void 0)
	],
	SocialController.prototype,
	"comments",
	null
);
__decorate(
	[
		(0, common_1.Post)("posts/:postId/comments"),
		__param(0, (0, common_1.Req)()),
		__param(1, (0, common_1.Param)("postId")),
		__param(2, (0, common_1.Body)()),
		__metadata("design:type", Function),
		__metadata("design:paramtypes", [
			Object,
			String,
			social_dto_1.CreateCommentDto
		]),
		__metadata("design:returntype", void 0)
	],
	SocialController.prototype,
	"comment",
	null
);
__decorate(
	[
		(0, common_1.Get)("users/me"),
		__param(0, (0, common_1.Req)()),
		__metadata("design:type", Function),
		__metadata("design:paramtypes", [Object]),
		__metadata("design:returntype", void 0)
	],
	SocialController.prototype,
	"me",
	null
);
__decorate(
	[
		(0, common_1.Patch)("users/me/profile"),
		__param(0, (0, common_1.Req)()),
		__param(1, (0, common_1.Body)()),
		__metadata("design:type", Function),
		__metadata("design:paramtypes", [Object, social_dto_1.UpdateProfileDto]),
		__metadata("design:returntype", void 0)
	],
	SocialController.prototype,
	"profile",
	null
);
__decorate(
	[
		(0, common_1.Get)("users/search"),
		__param(0, (0, common_1.Query)("q")),
		__metadata("design:type", Function),
		__metadata("design:paramtypes", [Object]),
		__metadata("design:returntype", void 0)
	],
	SocialController.prototype,
	"search",
	null
);
__decorate(
	[
		(0, common_1.Post)("users/:userId/follow"),
		__param(0, (0, common_1.Req)()),
		__param(1, (0, common_1.Param)("userId")),
		__metadata("design:type", Function),
		__metadata("design:paramtypes", [Object, String]),
		__metadata("design:returntype", void 0)
	],
	SocialController.prototype,
	"follow",
	null
);
__decorate(
	[
		(0, common_1.Delete)("users/:userId/follow"),
		__param(0, (0, common_1.Req)()),
		__param(1, (0, common_1.Param)("userId")),
		__metadata("design:type", Function),
		__metadata("design:paramtypes", [Object, String]),
		__metadata("design:returntype", void 0)
	],
	SocialController.prototype,
	"unfollow",
	null
);
__decorate(
	[
		(0, common_1.Get)("conversations"),
		__param(0, (0, common_1.Req)()),
		__metadata("design:type", Function),
		__metadata("design:paramtypes", [Object]),
		__metadata("design:returntype", void 0)
	],
	SocialController.prototype,
	"conversations",
	null
);
__decorate(
	[
		(0, common_1.Get)("conversations/:conversationId/messages"),
		__param(0, (0, common_1.Req)()),
		__param(1, (0, common_1.Param)("conversationId")),
		__metadata("design:type", Function),
		__metadata("design:paramtypes", [Object, String]),
		__metadata("design:returntype", void 0)
	],
	SocialController.prototype,
	"messages",
	null
);
__decorate(
	[
		(0, common_1.Post)("conversations/:conversationId/messages"),
		__param(0, (0, common_1.Req)()),
		__param(1, (0, common_1.Param)("conversationId")),
		__param(2, (0, common_1.Body)()),
		__metadata("design:type", Function),
		__metadata("design:paramtypes", [
			Object,
			String,
			social_dto_1.CreateMessageDto
		]),
		__metadata("design:returntype", void 0)
	],
	SocialController.prototype,
	"send",
	null
);
exports.SocialController = SocialController = __decorate(
	[
		(0, common_1.Controller)(),
		(0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
		__metadata("design:paramtypes", [social_service_1.SocialService])
	],
	SocialController
);
//# sourceMappingURL=social.controller.js.map
