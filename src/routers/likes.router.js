import express from "express";
import { likesController } from "../controllers/likes.controller.js";

const likesRouter = express.Router();

likesRouter.patch("/", likesController.update);
likesRouter.get("/res/:resId", likesController.findManyByRes);
likesRouter.get("/user/:userId", likesController.findManyByUser);

export default likesRouter;
