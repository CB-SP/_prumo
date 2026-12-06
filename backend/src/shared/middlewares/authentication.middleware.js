import AppError from "../errors/AppError.js"
import { JWT_SECRET } from "../../config/config.js"
import jwt from "jsonwebtoken"

const authenticationMiddleware = (req, res, next) => {
    const authorization = req.headers.authorization

    if (!authorization) {
        throw new AppError("Usuário não autenticado", 401)
    }

    const token = authorization.split(" ")[1]

    if (!token) {
        throw new AppError("Usuário não autenticado", 401)
    }

    try {
        const user = jwt.verify(token, JWT_SECRET)
        req.user = user
    } catch (error) {
        throw new AppError(`Token inválido: ${error}`, 401)
    }

    next()
}

export default authenticationMiddleware