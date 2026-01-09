import express from "express";
import {
  stockSupliers,
  getStockProduct,
  addProductSupplier,
} from "../controllers/stock-supplier";
import { authenticate } from "../middlewares/auth";
import { handleRegister, handleLogin } from "../controllers/auth-suppliers";
import { prisma } from "../prisma/client";

const router = express.Router();

router.put("/suppliers/stock", stockSupliers);
router.get("/product/stock/:id", getStockProduct);

router.post("/suppliers/register", handleRegister);
router.post("/suppliers/login", handleLogin);
router.post("/product/add", authenticate, addProductSupplier);

router.get("/suppliers/products", authenticate, async (req, res) => {
  const products = await prisma.stock.findMany({
    where: { supplierId: (req as any).user.id },
    include: { product: true },
  });

  res.json(products);
});
export default router;
