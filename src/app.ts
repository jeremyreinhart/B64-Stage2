import express from "express";
import postRouter from "./routes/post";

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use("/api/v1", postRouter);

app.listen(PORT, () => {
  console.log(`Server running in PORT ${PORT}`);
});
