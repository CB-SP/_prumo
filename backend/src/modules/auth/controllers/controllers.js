import * as services from "../services/auth.services.js"
import { loginDto } from "../dtos.js"
import { loginSchema } from "../schemas.js"
import validateSchema from "../../../shared/errors/validate.schema.js"

export const login = async (req, res) => {
    const credentials = validateSchema(loginSchema, loginDto(req.body))

    const token = await services.login(credentials)

    res.status(200).json({
        "success": true,
        "message": "Login efectuado com sucesso",
        "token": token
    })
}