import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export const getOrder = async (req: Request, res: Response) => {
  const limit = Number(req.query.limit) || 10;
  const offset = Number(req.query.offset) || 0;
  try {
    const group = await prisma.order.groupBy({
      by: ["userId"],
      _sum: { quantity: true },
      orderBy: { userId: "asc" },
      take: limit,
      skip: offset,
    });

    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    const results = group.map((g) => {
      const user = users.find((u) => u.id === g.userId);
      return {
        userId: g.userId,
        name: user?.name,
        email: user?.email,
        quantity: g._sum.quantity,
      };
    });
    res.status(200).json({
      message: "Total User Order Data",
      data: results,
    });
  } catch (error) {
    res.status(500).json({
      message: "User Order Data not Found",
    });
  }
};
