import express from "express";
import { getOrder } from "../controllers/order";

const router = express.Router();

router.get("/order/summary", getOrder);

export default router;
