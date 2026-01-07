import expres from "express";
import {
  getPost,
  getCommentsByPost,
  getCommentsSummary,
} from "../controllers/post";

const router = expres.Router();

router.get("/posts", getPost);
router.get("/posts/:id/comments", getCommentsByPost);
router.get("/posts/comments-summary", getCommentsSummary);

export default router;
