import express from "express";
import { stockSupliers, getStockProduct } from "../controllers/stock-supplier";

const router = express.Router();

router.put("/suppliers/stock", stockSupliers);
router.get("/product/stock/:id", getStockProduct);

export default router;
