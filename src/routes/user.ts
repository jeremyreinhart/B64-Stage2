import express from "express";
import { handleLogin, handleRegister } from "../controllers/auth-users";
import { upload } from "../utils/multer";
import limiter from "../middlewares/rate-limit";
import { corsMiddleware } from "../middlewares/cors";
const cors = require("cors");
const router = express.Router();

router.post(
  "/upload-profile-picture",
  corsMiddleware,
  limiter,
  upload.single("profile"),
  handleRegister
);

export default router;
