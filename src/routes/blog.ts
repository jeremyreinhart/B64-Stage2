import express from "express"
import { getBlog, createBlog, updateBlog, deleteBlog } from "../controllers/blog"

const router = express.Router()

router.get("/blog", getBlog)
router.post("/blog", createBlog)
router.put("/blog/:id", updateBlog)
router.delete("/blog/:id", deleteBlog)

export default router