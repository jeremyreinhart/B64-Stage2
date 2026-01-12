import { Request, Response } from "express";
import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: "src/uploads",
  filename: (req: Request, file, cb) => {
    const uniqueSuffix =
      Date.now() + "-" + Math.round(Math.random() * 1e9) + "-" + file.fieldname;
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const size = 1 * 1024 * 1024;

export const upload = multer({
  storage: storage,
  limits: {
    fileSize: size,
  },
});
