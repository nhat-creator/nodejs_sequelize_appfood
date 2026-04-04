import express from "express";
import likesRouter from "./likes.router.js";
import ratesRouter from "./rates.router.js";
import ordersRouter from "./orders.router.js";

const rootRouter = express.Router();

rootRouter.use("/likes", likesRouter);
rootRouter.use("/rates", ratesRouter);
rootRouter.use("/orders", ordersRouter);

export default rootRouter;
