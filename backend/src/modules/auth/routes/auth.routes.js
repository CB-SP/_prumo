import Router from "express"
import * as controllers from "../controllers/controllers.js"
import asyncHandler from "../../../shared/utils/async.handler.js"

const router =  Router()

router.post("/login", asyncHandler(controllers.login))
router.post("/refresh", asyncHandler(controllers.refresh))

export default router