import { type Request, type Response, Router } from "express";
import { HttpStatus } from "../core/types/http-statuses.types.js";
import {
	blogsCollection,
	commentsCollection,
	postsCollection,
} from "../db/mongo.js";
import { DeviceModel } from "../features/devices/domain/device.entity.js";
import { UserModel } from "../features/users/domain/user.entity.js";

export const testingRouter = Router();

testingRouter.get("/", (_req: Request, res: Response) => {
	res.status(HttpStatus.Ok).send("testing url");
});

testingRouter.delete("/all-data", async (_req: Request, res: Response) => {
	console.log("deletealldata");
	await postsCollection.drop();
	await blogsCollection.drop();
	await UserModel.deleteMany({});
	await commentsCollection.drop();
	await DeviceModel.deleteMany({});

	res.sendStatus(HttpStatus.NoContent);
});
