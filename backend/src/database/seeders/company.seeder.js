import pool from "../db.js"
import { randomUUID } from "node:crypto"
import { ADMIN_NAME, COMPANY_NAME } from "../../config/config.js"
import AppError from "../../shared/errors/AppError.js"

const companySeed = async () => {
    try {
        const id = randomUUID()

        const [row] = await pool.execute(
            "SELECT id AS user_id FROM users WHERE name = ? LIMIT 1",
            [ADMIN_NAME]
        )

        const { user_id } = row[0]

        await pool.execute(
            "INSERT INTO companies (id, name, created_by, updated_by) VALUES (UUID_TO_BIN(?), ?, ?, ?) ON DUPLICATE KEY UPDATE name = name",
            [id, COMPANY_NAME, user_id, user_id]
        )

        console.log("Company checked")
    } catch (error) {
        throw new AppError(`Falha ao criar empresa: ${error}`, 500)
    }
}

export default companySeed