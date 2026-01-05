import  express from "express";
import { getOrder, addOrder, deleteOrder } from "../controllers/order-controller";

const router = express.Router()

router.get("/order", getOrder)
router.post("/order", addOrder )
router.delete("/order/:id", deleteOrder)

export default router