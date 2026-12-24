import { Router } from 'express'
import authRoutes from "../modules/auth/routes/auth.routes.js"

const router = Router()

router.use("/api/auth", authRoutes)

router.get("/", (req, res) => {
    res.status(200).json({
        "success": true,
        "message": "Prumo's API is running",
        "version": "1.0.0"
    })
})

export default router