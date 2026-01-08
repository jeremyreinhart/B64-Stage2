import express from "express";
import { transferPoints, getUser } from "../controllers/transfer-points";

const router = express.Router();

router.post("/transfer-points", transferPoints);
router.get("/user/:id", getUser);

export default router;
