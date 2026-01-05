import  express  from "express"
import postRouter from "../src/routes/post-route"
const app = express()
const PORT = 3000

app.use(express.json());

app.use("/api/v1", postRouter)


app.listen(PORT, () => {
    console.log(`Server running in Port ${PORT}`)
})