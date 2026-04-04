import express from "express";
import { ratesController } from "../controllers/rates.controller.js";

const ratesRouter = express.Router();

ratesRouter.post("/", ratesController.create);
ratesRouter.get("/res/:resId", ratesController.findManyByRes);
ratesRouter.get("/user/:userId", ratesController.findManyByUser);

export default ratesRouter;
