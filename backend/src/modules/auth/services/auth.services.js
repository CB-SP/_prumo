import AppError from "../../../shared/errors/AppError.js"
import * as repositories from "../repositories/auth.repositories.js"
import { JWT_SECRET } from "../../../config/config.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import { randomUUID } from "node:crypto"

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

    const tokens = generateTokens(id, avatar, name, role, type)

    return tokens
}

export const refresh = async (token) => {
    const { refresh_token } = token
    const refresh_token_user_id = verifyRefreshToken(refresh_token)

    const user = await repositories.refresh(refresh_token_user_id)

    if (!user) {
        throw new AppError("Sessão expirada", 401)
    }

    const { user_id, user_avatar, user_name, user_role, user_type, refresh_token_hash, refresh_token_id } = user

    const is_refresh_token_valid = bcrypt.compare(refresh_token, refresh_token_hash)

    if (!is_refresh_token_valid) {
        throw new AppError("Token inválido", 401)
    }

    revokeRefreshToken(refresh_token_id)

    const tokens = generateTokens(user_id, user_avatar, user_name, user_role, user_type)

    return tokens
}

const verifyRefreshToken = (refresh_token) => {
    const token_info = jwt.verify(refresh_token, JWT_SECRET)

    if (!token_info) {
        throw new AppError("Token inválido", 401)
    }

    const { user_id } = token_info

    return user_id
}

const revokeRefreshToken = async (refresh_token_id) => {
    const is_refresh_token_hash_revoked = await repositories.revokeRefreshToken(refresh_token_id)

    if (!is_refresh_token_hash_revoked) {
        throw new AppError("Falha ao revogar refresh token", 500)
    }
}

const generateTokens = (user_id, user_avatar, user_name, user_role, user_type) => {
    const token = jwt.sign(
        { user_id, user_avatar, user_name, user_role, user_type },
        JWT_SECRET,
        { expiresIn: "15m"}
    )

    const refresh_token = jwt.sign(
        { user_id },
        JWT_SECRET,
        { expiresIn: "7d"}
    )

    if (!token || !refresh_token) {
        throw new AppError("Falha ao gerar tokens", 500)
    }

    saveRefreshTokenHash(refresh_token, user_id)

    return {
        "token": token,
        "refresh_token": refresh_token
    }
}

const saveRefreshTokenHash = async (refresh_token, user_id) => {
    const refresh_token_hash = await bcrypt.hash(refresh_token, 8)
    const refresh_token_id = randomUUID()
    const expires_at = new Date()
    expires_at.setDate(expires_at.getDate() + 7)

    const is_refresh_token_hash_saved = await repositories.saveRefreshTokenHash(refresh_token_id, user_id, refresh_token_hash, expires_at)

    if (!is_refresh_token_hash_saved) {
        throw new AppError("Falha ao salvar token", 500)
    }
}