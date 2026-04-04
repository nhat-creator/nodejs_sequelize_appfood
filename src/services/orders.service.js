import { prisma } from "../common/prisma/connect.prisma.js";

export const ordersService = {
  // Thêm order (user đặt món)
  async create(req) {
    const { userId, foodId, amount, code, arrSubId } = req.body;
    const result = await prisma.orders.create({
      data: {
        userId: Number(userId),
        foodId: Number(foodId),
        amount: Number(amount),
        code: code || null,
        arrSubId: arrSubId || null,
      },
    });
    return result;
  },
};
