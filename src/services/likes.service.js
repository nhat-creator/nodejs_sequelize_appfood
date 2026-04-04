import { prisma } from "../common/prisma/connect.prisma.js";
export const likesService = {
  // Like / Unlike theo userId + resId
  async update(req) {
    const { userId, resId } = req.query;
    const current = await prisma.likeRes.findFirst({
      where: {
        userId: Number(userId),
        resId: Number(resId),
      },
    });

    if (!current) {
      // Chưa có record => tạo mới với isLike: true
      await prisma.likeRes.create({
        data: {
          userId: Number(userId),
          resId: Number(resId),
          isLike: true,
          dateLike: new Date(),
        },
      });
    } else {
      await prisma.likeRes.update({
        where: { id: current.id },
        data: {
          isLike: !current.isLike,
          dateLike: new Date(),
        },
      });
    }
    return true;
  },

  // Lấy danh sách like theo nhà hàng
  async findManyByRes(req) {
    const { resId } = req.params;
    const result = await prisma.likeRes.findMany({
      where: {
        resId: Number(resId),
        isLike: true,
      },
    });
    return result;
  },

  // Lấy danh sách like theo user
  async findManyByUser(req) {
    const { userId } = req.params;
    const result = await prisma.likeRes.findMany({
      where: {
        userId: Number(userId),
        isLike: true,
      },
    });
    return result;
  },
};
