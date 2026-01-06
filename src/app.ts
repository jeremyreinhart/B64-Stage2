import express from "express";
import productRouter from "./routes/product"

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", productRouter)

app.listen(process.env.PORT, () => {
    console.log("Server is running")
})