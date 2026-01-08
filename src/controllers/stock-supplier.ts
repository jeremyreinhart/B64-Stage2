import { Request, Response } from "express";
import { prisma } from "../prisma/client";

interface StockUpdate {
  supplierId: number;
  productId: number;
  quantity: number;
}

export const stockSupliers = async (req: Request, res: Response) => {
  try {
    const updates = req.body as StockUpdate[];

    const validation = updates.find((u) => u.quantity < 0);
    if (validation) {
      return res.status(400).json({
        message: "The number entered cannot be less than 1.",
      });
    }

    const updateStocks = await Promise.all(
      updates.map((u) =>
        prisma.stock.upsert({
          where: {
            supplierId_productId: {
              supplierId: u.supplierId,
              productId: u.productId,
            },
          },
          update: {
            quantity: {
              increment: u.quantity,
            },
          },
          create: {
            supplierId: u.supplierId,
            productId: u.productId,
            quantity: u.quantity,
          },
        })
      )
    );

    res.json({ message: "Stock updated successfully", data: updateStocks });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getStockProduct = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const stockProducts = await prisma.product.findMany({
      where: { id },
      select: {
        id: true,
        name: true,
        stock: { select: { quantity: true } },
      },
    });

    if (stockProducts.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    const product = stockProducts[0];
    const totalStock = product.stock.reduce((sum, s) => sum + s.quantity, 0);

    res.status(200).json({
      message: "Get data Product",
      data: {
        id: product.id,
        name: product.name,
        quantity: totalStock,
      },
    });
  } catch (error) {
    res.status(500).json("Failed to fetch data");
  }
};
