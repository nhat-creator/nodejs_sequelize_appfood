import { prisma } from "../common/prisma/connect.prisma.js";

export const ratesService = {
  // Thêm đánh giá nhà hàng
  async create(req) {
    const { userId, resId, amount } = req.body;
    const result = await prisma.rateRes.create({
      data: {
        userId: Number(userId),
        resId: Number(resId),
        amount: Number(amount),
        dateRate: new Date(),
      },
    });
    return result;
  },

  // Lấy danh sách đánh giá theo nhà hàng
  async findManyByRes(req) {
    const { resId } = req.params;
    const result = await prisma.rateRes.findMany({
      where: { resId: Number(resId) },
    });
    return result;
  },

  // Lấy danh sách đánh giá theo user
  async findManyByUser(req) {
    const { userId } = req.params;
    const result = await prisma.rateRes.findMany({
      where: { userId: Number(userId) },
    });
    return result;
  },
};
