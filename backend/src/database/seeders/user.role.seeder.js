import pool from "../db.js"
import { randomUUID } from "node:crypto"
import fs from "fs/promises"
import AppError from "../../shared/errors/AppError.js"

const userRoleSeed = async () => {
    try {
        const [ { name } ] = JSON.parse(await fs.readFile("src/database/factories/admin.json", "utf-8"))
        const [ { role } ] = JSON.parse(await fs.readFile("src/database/factories/roles.json", "utf-8"))

        const [role_row] = await pool.execute(
            "SELECT id AS role_id FROM roles WHERE role = ? LIMIT 1",
            [role]
        )

        const { role_id } = role_row[0]

        const [admin] = await pool.execute(
            "SELECT id AS admin_id FROM users WHERE name = ? LIMIT 1",
            [name]
        )

        const { admin_id } = admin[0]

        await pool.execute(
            "INSERT INTO user_roles (id, user, role) VALUES (UUID_TO_BIN(?), ?, ?) ON DUPLICATE KEY UPDATE user = user, role = role",
            [randomUUID(), admin_id, role_id]
        )

        console.log("Admin - Role checked")
    } catch (error) {
        throw new AppError(`Falha ao associar role ao usuário: ${error}`, 500)
    }
}

export default userRoleSeed