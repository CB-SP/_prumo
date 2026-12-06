import pool from "../db.js"
import { randomUUID } from "node:crypto"
import bcrypt from "bcrypt"
import AppError from "../../shared/errors/AppError.js"
import { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_STATUS, ADMIN_TYPE } from "../../config/config.js"

const adminSeed = async () => {
    try {
        console.log("Criando Administrador...")

        const id = randomUUID()
        const password = await bcrypt.hash(ADMIN_PASSWORD, 8)

        const [row] = await pool.execute(
            "SELECT id AS role FROM roles WHERE role = 'Administrador' LIMIT 1"
        )

        const { role } = row[0]

        await pool.execute(
            "INSERT INTO users (id, name, email, password, role, status, type) VALUES (UUID_TO_BIN(?), ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE email = email",
            [id, ADMIN_NAME, ADMIN_EMAIL, password, role, ADMIN_STATUS, ADMIN_TYPE]
        )

        console.log("Administrador criado...")
    } catch (error) {
        throw new AppError(`Falha ao criar Administrador: ${error}`, 500)
    }
}

export default adminSeed