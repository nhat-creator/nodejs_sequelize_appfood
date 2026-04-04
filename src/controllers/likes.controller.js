import { likesService } from "../services/likes.service.js";
import { responseSuccess } from "../common/helpers/response.helper.js";

export const likesController = {
  async update(req, res, next) {
    const result = await likesService.update(req);
    const response = responseSuccess(
      result,
      `Toggle like user #${req.params.userId} / res #${req.params.resId} successfully`,
    );
    res.status(response.statusCode).json(response);
  },

  async findManyByRes(req, res, next) {
    const result = await likesService.findManyByRes(req);
    const response = responseSuccess(
      result,
      `Get likes by restaurant #${req.params.resId} successfully`,
    );
    res.status(response.statusCode).json(response);
  },

  async findManyByUser(req, res, next) {
    const result = await likesService.findManyByUser(req);
    const response = responseSuccess(
      result,
      `Get likes by user #${req.params.userId} successfully`,
    );
    res.status(response.statusCode).json(response);
  },
};
