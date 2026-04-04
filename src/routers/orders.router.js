import express from "express";
import { ordersController } from "../controllers/orders.controller.js";

const ordersRouter = express.Router();

ordersRouter.post("/", ordersController.create);

export default ordersRouter;
