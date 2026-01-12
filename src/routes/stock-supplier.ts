import express from "express";
import {
  stockSupliers,
  getStockProduct,
  addProductSupplier,
} from "../controllers/stock-supplier";
import { authenticate } from "../middlewares/auth";
import { handleRegister, handleLogin } from "../controllers/auth-suppliers";
import { prisma } from "../prisma/client";
import limiter from "../middlewares/rate-limit";
import { corsMiddleware } from "../middlewares/cors";
import { upload } from "../utils/multer";

const router = express.Router();

router.put("/suppliers/stock", stockSupliers);
router.get("/product/stock/:id", getStockProduct);

router.post("/suppliers/register", handleRegister);
router.post("/suppliers/login", handleLogin);
router.post(
  "/products/upload-image",
  corsMiddleware,
  limiter,
  upload.single("image"),
  authenticate,
  addProductSupplier
);

router.get("/suppliers/products", authenticate, async (req, res) => {
  const products = await prisma.stock.findMany({
    where: { supplierId: (req as any).user.id },
    include: { product: true },
  });

  res.json(products);
});
export default router;
