import express from "express";
import { getProduct } from "../controllers/product";

const router = express.Router();

router.get("/product", getProduct);

export default router;
