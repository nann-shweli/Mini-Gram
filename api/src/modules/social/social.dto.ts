import { MediaType } from "@prisma/client";
import {
	IsArray,
	IsEnum,
	IsOptional,
	IsString,
	Length,
	MaxLength,
	ValidateNested
} from "class-validator";
import { Type } from "class-transformer";
export class MediaDto {
	@IsString() storageKey!: string;
	@IsEnum(MediaType) type!: MediaType;
	@IsOptional() width?: number;
	@IsOptional() height?: number;
	@IsOptional() durationMs?: number;
}
export class CreatePostDto {
	@IsString() @MaxLength(2200) caption!: string;
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => MediaDto)
	media!: MediaDto[];
}
export class CreateCommentDto {
	@IsString() @Length(1, 1000) body!: string;
	@IsOptional() @IsString() parentId?: string;
}
export class UpdateProfileDto {
	@IsOptional() @IsString() @MaxLength(80) displayName?: string;
	@IsOptional() @IsString() @MaxLength(150) bio?: string;
	@IsOptional() @IsString() website?: string;
}
export class CreateMessageDto {
	@IsOptional() @IsString() @MaxLength(5000) body?: string;
	@IsOptional() @IsString() mediaKey?: string;
}
