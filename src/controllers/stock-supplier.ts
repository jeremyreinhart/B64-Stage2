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

    const valid = updates.filter((u) => u.quantity > 0);
    const notValid = updates.filter((u) => u.quantity <= 0);
    if (notValid) {
      return res.status(400).json({
        message: "The number entered cannot be less than 1.",
      });
    }

    const updateStocks = await Promise.all(
      valid.map((u) =>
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

export const addProductSupplier = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      res.status(400).json({ message: "No file Uploaded" });
      return;
    }
    const { name, price, quantity } = req.body;
    const image = req.file.filename;

    const parsedPrice = Number(price);
    const parsedQuantity = Number(quantity);

    if (price < 0) {
      res.json({ message: "The product price cannot be less than 0" });
      return;
    }
    if (name.length < 3) {
      res.json({ message: "product name minimum 3 characters" });
      return;
    }
    if (quantity < 1) {
      res.json({ message: "Added products cannot be empty" });
    }
    const product = await prisma.product.create({
      data: {
        name,
        price: parsedPrice,
        image,
        stock: {
          create: {
            quantity: parsedQuantity,
            supplierId: (req as any).user.id,
          },
        },
      },
    });
    res.status(200).json({
      message: "Product added successfully",
      data: product,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// export const addProductSupplier = (req: Request, res: Response) => {};
