import * as services from "../services/auth.services.js"
import { loginDto, refreshDto } from "../dtos.js"
import { loginSchema, refreshTokenSchema } from "../schemas.js"
import validateSchema from "../../../shared/errors/validate.schema.js"

export const login = async (req, res) => {
    const credentials = validateSchema(loginSchema, loginDto(req.body))

    const tokens = await services.login(credentials)

    res.status(200).json({
        "success": true,
        "message": "Login efectuado com sucesso",
        "token": tokens.token,
        "refresh_token": tokens.refresh_token
    })
}

export const refresh = async (req, res) => {
    const refresh_token = validateSchema(refreshTokenSchema, refreshDto(req.body))

    const tokens = await services.refresh(refresh_token)

    res.status(200).json({
        "success": true,
        "tokens": tokens
    })
}