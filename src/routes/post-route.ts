import  express  from "express"
import { getPost, createPost, editPost, deletePost } from "../controllers/post-controller"
const router = express.Router()

router.get("/posts", getPost)
router.post("/posts", createPost)
router.put("/posts/:id", editPost)
router.delete("/posts/:id", deletePost)

export default router