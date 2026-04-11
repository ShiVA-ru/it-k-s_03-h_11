import type { WithId } from "mongodb";
import type { Comment } from "../../domain/comment.entity.js";
import type { CommentView } from "../../types/comments.view.type.js";

export const mapEntityToViewModel = (
	dbEntity: WithId<Comment>,
): CommentView => ({
	id: dbEntity._id.toString(),
	content: dbEntity.content,
	commentatorInfo: dbEntity.commentatorInfo,
	createdAt: dbEntity.createdAt.toISOString(),
});
