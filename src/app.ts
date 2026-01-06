import express from "express"
import userRouter from "./routes/user"
import blogRouter from "./routes/blog"

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", userRouter)
app.use("/api/v1", blogRouter)

app.listen(process.env.PORT, () => {
    console.log("Server is running")
})