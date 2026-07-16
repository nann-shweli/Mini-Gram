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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateMessageDto =
	exports.UpdateProfileDto =
	exports.CreateCommentDto =
	exports.CreatePostDto =
	exports.MediaDto =
		void 0;
const client_1 = require("@prisma/client");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class MediaDto {
	storageKey;
	type;
	width;
	height;
	durationMs;
}
exports.MediaDto = MediaDto;
__decorate(
	[(0, class_validator_1.IsString)(), __metadata("design:type", String)],
	MediaDto.prototype,
	"storageKey",
	void 0
);
__decorate(
	[
		(0, class_validator_1.IsEnum)(client_1.MediaType),
		__metadata(
			"design:type",
			typeof (_a =
				typeof client_1.MediaType !== "undefined" && client_1.MediaType) ===
				"function"
				? _a
				: Object
		)
	],
	MediaDto.prototype,
	"type",
	void 0
);
__decorate(
	[(0, class_validator_1.IsOptional)(), __metadata("design:type", Number)],
	MediaDto.prototype,
	"width",
	void 0
);
__decorate(
	[(0, class_validator_1.IsOptional)(), __metadata("design:type", Number)],
	MediaDto.prototype,
	"height",
	void 0
);
__decorate(
	[(0, class_validator_1.IsOptional)(), __metadata("design:type", Number)],
	MediaDto.prototype,
	"durationMs",
	void 0
);
class CreatePostDto {
	caption;
	media;
}
exports.CreatePostDto = CreatePostDto;
__decorate(
	[
		(0, class_validator_1.IsString)(),
		(0, class_validator_1.MaxLength)(2200),
		__metadata("design:type", String)
	],
	CreatePostDto.prototype,
	"caption",
	void 0
);
__decorate(
	[
		(0, class_validator_1.IsArray)(),
		(0, class_validator_1.ValidateNested)({ each: true }),
		(0, class_transformer_1.Type)(() => MediaDto),
		__metadata("design:type", Array)
	],
	CreatePostDto.prototype,
	"media",
	void 0
);
class CreateCommentDto {
	body;
	parentId;
}
exports.CreateCommentDto = CreateCommentDto;
__decorate(
	[
		(0, class_validator_1.IsString)(),
		(0, class_validator_1.Length)(1, 1000),
		__metadata("design:type", String)
	],
	CreateCommentDto.prototype,
	"body",
	void 0
);
__decorate(
	[
		(0, class_validator_1.IsOptional)(),
		(0, class_validator_1.IsString)(),
		__metadata("design:type", String)
	],
	CreateCommentDto.prototype,
	"parentId",
	void 0
);
class UpdateProfileDto {
	displayName;
	bio;
	website;
}
exports.UpdateProfileDto = UpdateProfileDto;
__decorate(
	[
		(0, class_validator_1.IsOptional)(),
		(0, class_validator_1.IsString)(),
		(0, class_validator_1.MaxLength)(80),
		__metadata("design:type", String)
	],
	UpdateProfileDto.prototype,
	"displayName",
	void 0
);
__decorate(
	[
		(0, class_validator_1.IsOptional)(),
		(0, class_validator_1.IsString)(),
		(0, class_validator_1.MaxLength)(150),
		__metadata("design:type", String)
	],
	UpdateProfileDto.prototype,
	"bio",
	void 0
);
__decorate(
	[
		(0, class_validator_1.IsOptional)(),
		(0, class_validator_1.IsString)(),
		__metadata("design:type", String)
	],
	UpdateProfileDto.prototype,
	"website",
	void 0
);
class CreateMessageDto {
	body;
	mediaKey;
}
exports.CreateMessageDto = CreateMessageDto;
__decorate(
	[
		(0, class_validator_1.IsOptional)(),
		(0, class_validator_1.IsString)(),
		(0, class_validator_1.MaxLength)(5000),
		__metadata("design:type", String)
	],
	CreateMessageDto.prototype,
	"body",
	void 0
);
__decorate(
	[
		(0, class_validator_1.IsOptional)(),
		(0, class_validator_1.IsString)(),
		__metadata("design:type", String)
	],
	CreateMessageDto.prototype,
	"mediaKey",
	void 0
);
//# sourceMappingURL=social.dto.js.map
