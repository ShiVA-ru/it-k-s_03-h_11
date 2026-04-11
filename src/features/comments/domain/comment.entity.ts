import type { HydratedDocument, Model } from "mongoose";
import mongoose, { model } from "mongoose";
import type { CommentatorInfoType } from "../types/comments.commentator-info.type.js";

export type Comment = {
	content: string;
	postId: string;
	commentatorInfo: CommentatorInfoType;
	createdAt: Date;
};

type CommentModel = Model<Comment>;

export type CommentDocument = HydratedDocument<Comment>;

const CommentatorInfoSchema = new mongoose.Schema<CommentatorInfoType>({
	userId: { type: String, required: true },
	userLogin: { type: String, required: true },
});

const CommentSchema = new mongoose.Schema<Comment>({
	content: { type: String, trim: true, required: true },
	postId: { type: String, required: true },
	commentatorInfo: CommentatorInfoSchema,
	createdAt: { type: Date, default: Date.now },
});

export const CommentModel = model<Comment, CommentModel>(
	"Comment",
	CommentSchema,
);
