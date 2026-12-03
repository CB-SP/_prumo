import AppError from "../../../shared/errors/AppError.js"
import * as repositories from "../repositories/auth.repositories.js"
import { JWT_SECRET } from "../../../config/config.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

export const login = async (credentials) => {
    const { email, password } = credentials

    const user = await repositories.findByEmail(email)

    if (!user) {
        throw new AppError("Usuário não encontrado", 404)
    }

    const { id, avatar, name, role, type, hash } = user

    const is_password_valid = await bcrypt.compare(password, hash)

    if (!is_password_valid) {
        throw new AppError("Usuário ou password incorrecta", 400)
    }

    const token = jwt.sign(
        { id, avatar, name, role, type },
        JWT_SECRET,
        { expiresIn: "15m"}
    )

    return token
}