import { ordersService } from "../services/orders.service.js";
import { responseSuccess } from "../common/helpers/response.helper.js";

export const ordersController = {
  async create(req, res, next) {
    const result = await ordersService.create(req);
    const response = responseSuccess(result, "Order created successfully");
    res.status(response.statusCode).json(response);
  },
};
