import AppError from "../errors/AppError.js"
import { JWT_SECRET } from "../../config/config.js"
import jwt from "jsonwebtoken"

const authenticationMiddleware = (req, res, next) => {
    const authorization = req.headers.authorization

    if (!authorization) {
        throw new AppError("ACCESS_TOKEN_MISSING", 401)
    }

    const [scheme, token] = authorization.split(" ")

    if (scheme !== "Bearer") {
        throw new AppError("ACCESS_TOKEN_INVALID", 401)
    }

    if (!token) {
        throw new AppError("ACCESS_TOKEN_MISSING", 401)
    }

    try {
        const user = jwt.verify(token, JWT_SECRET)
        req.user = user
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            throw new AppError("ACCESS_TOKEN_EXPIRED", 401)
        }

        throw new AppError("ACCESS_TOKEN_INVALID", 401)
    }

    next()
}

export default authenticationMiddleware