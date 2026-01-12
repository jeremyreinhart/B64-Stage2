import express from "express";
import transferRouter from "./routes/transfer-points";
import stockRouter from "./routes/stock-supplier";
import userRouter from "./routes/user";
import cookieParser from "cookie-parser";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());
app.use("/api/v1", transferRouter);
app.use("/api/v1", stockRouter);
app.use("/api/v1", userRouter);

app.use((err: any, res: any, req: any, next: any) => {
  console.log(err);
  res
    .status(err.status || 500)
    .json({ error: err.message || "Internal server Error" });
});

app.listen(PORT, () => {
  console.log(`Server running at PORT ${PORT}`);
});
