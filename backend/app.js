import "dotenv/config"
import express from "express"
import router from "./src/routes/index.js"
import errorMiddleware from "./src/shared/middlewares/error.middleware.js"

const app = express()

app.use(express.json())

app.use(router)

app.use(errorMiddleware)

export default app