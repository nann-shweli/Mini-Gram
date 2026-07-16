import { MediaType } from "@prisma/client";
export declare class MediaDto {
	storageKey: string;
	type: MediaType;
	width?: number;
	height?: number;
	durationMs?: number;
}
export declare class CreatePostDto {
	caption: string;
	media: MediaDto[];
}
export declare class CreateCommentDto {
	body: string;
	parentId?: string;
}
export declare class UpdateProfileDto {
	displayName?: string;
	bio?: string;
	website?: string;
}
export declare class CreateMessageDto {
	body?: string;
	mediaKey?: string;
}
