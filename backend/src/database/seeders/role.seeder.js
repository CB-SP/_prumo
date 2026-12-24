import pool from "../db.js"
import { randomUUID } from "node:crypto"
import AppError from "../../shared/errors/AppError.js"
import { ADMIN_NAME, COMPANY_NAME, DEFAULT_ROLE } from "../../config/config.js"

const roleSeed = async () => {
    try {
        const id = randomUUID()
        const description = "Responsável pela gestão e administração do sistema, com acesso total às funcionalidades, permissões e configurações, podendo gerir utilizadores e supervisionar todas as operações."

        const [user] = await pool.execute(
            "SELECT id AS user_id FROM users WHERE name = ? LIMIT 1",
            [ADMIN_NAME]
        )

        const { user_id } = user[0]

        const [company] = await pool.execute(
            "SELECT id AS company_id FROM companies WHERE name = ? LIMIT 1",
            [COMPANY_NAME]
        )

        const { company_id } = company[0]

        await pool.execute(
            "INSERT INTO roles (id, role, description, company, created_by, updated_by) VALUES (UUID_TO_BIN(?), ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE role = role",
            [id, DEFAULT_ROLE, description, company_id, user_id, user_id]
        )

        console.log("Admin Role checked")
    } catch (error) {
        throw new AppError(`Falha ao criar role Administrador: ${error}`, 500)
    }
}

export default roleSeed