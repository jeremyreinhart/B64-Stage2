import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export const transferPoints = async (req: Request, res: Response) => {
  const { amount, senderId, receiverId } = req.body;

  try {
    if (amount <= 0) {
      res
        .status(400)
        .json({ message: "The points submitted must not be less than 1" });
      return;
    }
    const [sender, receiver] = await Promise.all([
      prisma.user.findUnique({ where: { id: senderId } }),
      prisma.user.findUnique({ where: { id: receiverId } }),
    ]);

    if (!sender) {
      res.status(400).json({ message: "Sender not found" });
      return;
    }
    if (!receiver) {
      res.status(400).json({ message: "Receiver not found" });
      return;
    }
    if (sender.points < amount) {
      res.status(400).json({ message: "your points are not Enough or Less" });
      return;
    }

    await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: senderId },
        data: { points: { decrement: amount } },
      });

      await tx.user.update({
        where: { id: receiverId },
        data: { points: { increment: amount } },
      });
    });

    res.status(200).json({ message: "Transfer point succes" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getUser = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        points: true,
      },
    });
    res.status(200).json({ message: "Data found", data: user });
  } catch (error) {
    res.status(500).json({ message: "Internal server Error" });
  }
};
