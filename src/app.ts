import express from "express";
import productRouter from "./routes/product";
import orderRouter from "./routes/order";
const PORT = 3000;
const app = express();

app.use(express.json());

app.use("/api/v1", productRouter);
app.use("/api/v1", orderRouter);

app.listen(PORT, () => {
  console.log(`Server running in PORT ${PORT}`);
});
