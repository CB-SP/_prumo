import pool from "../db.js"
import { randomUUID } from "node:crypto"
import bcrypt from "bcrypt"
import AppError from "../../shared/errors/AppError.js"
import { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_STATUS, ADMIN_TYPE } from "../../config/config.js"

const adminSeed = async () => {
    try {
        const id = randomUUID()
        const password = await bcrypt.hash(ADMIN_PASSWORD, 8)

        await pool.execute(
            "INSERT INTO users (id, name, email, password, status, type) VALUES (UUID_TO_BIN(?), ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE email = email",
            [id, ADMIN_NAME, ADMIN_EMAIL, password, ADMIN_STATUS, ADMIN_TYPE]
        )

        console.log("Admin checked")
    } catch (error) {
        throw new AppError(`Falha ao criar Administrador: ${error}`, 500)
    }
}

export default adminSeed