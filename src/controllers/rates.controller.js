import { ratesService } from "../services/rates.service.js";
import { responseSuccess } from "../common/helpers/response.helper.js";

export const ratesController = {
  async create(req, res, next) {
    const result = await ratesService.create(req);
    const response = responseSuccess(result, "Create rate successfully");
    res.status(response.statusCode).json(response);
  },

  async findManyByRes(req, res, next) {
    const result = await ratesService.findManyByRes(req);
    const response = responseSuccess(
      result,
      `Get rates by restaurant #${req.params.resId} successfully`,
    );
    res.status(response.statusCode).json(response);
  },

  async findManyByUser(req, res, next) {
    const result = await ratesService.findManyByUser(req);
    const response = responseSuccess(
      result,
      `Get rates by user #${req.params.userId} successfully`,
    );
    res.status(response.statusCode).json(response);
  },
};
