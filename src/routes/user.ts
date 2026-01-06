import express from "express"
import { getUser, createUser, updateUser, deleteUser } from "../controllers/user"

const router = express.Router()

router.get("/user", getUser)
router.post("/user", createUser)
router.put("/user/:id", updateUser)
router.delete("/user/:id", deleteUser)

export default router