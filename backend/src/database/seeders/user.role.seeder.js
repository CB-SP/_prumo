import pool from "../db.js"
import { randomUUID } from "node:crypto"
import AppError from "../../shared/errors/AppError.js"
import { ADMIN_NAME, DEFAULT_ROLE } from "../../config/config.js"

const userRoleSeed = async () => {
    try {
        const id = randomUUID()

        const [role] = await pool.execute(
            "SELECT id AS role_id FROM roles WHERE role = ? LIMIT 1",
            [DEFAULT_ROLE]
        )

        const { role_id } = role[0]

        const [user] = await pool.execute(
            "SELECT id AS user_id FROM users WHERE name = ? LIMIT 1",
            [ADMIN_NAME]
        )

        const { user_id } = user[0]

        await pool.execute(
            "INSERT INTO user_roles (id, user, role) VALUES (UUID_TO_BIN(?), ?, ?) ON DUPLICATE KEY UPDATE user = user, role = role",
            [id, user_id, role_id]
        )

        console.log("Admin - Role checked")
    } catch (error) {
        throw new AppError(`Falha ao associar role ao usuário: ${error}`, 500)
    }
}

export default userRoleSeed