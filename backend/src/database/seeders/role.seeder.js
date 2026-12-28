import pool from "../db.js"
import { randomUUID } from "node:crypto"
import fs from "fs/promises"
import AppError from "../../shared/errors/AppError.js"

const roleSeed = async () => {
    try {
        const [ { name } ] = JSON.parse(await fs.readFile("src/database/factories/admin.json", "utf-8"))
        const [ { company } ] = JSON.parse(await fs.readFile("src/database/factories/company.json", "utf-8"))
        const [ { role, description } ] = JSON.parse(await fs.readFile("src/database/factories/roles.json", "utf-8"))

        const [admin] = await pool.execute(
            "SELECT id AS admin_id FROM users WHERE name = ? LIMIT 1",
            [name]
        )

        const { admin_id } = admin[0]

        const [company_row] = await pool.execute(
            "SELECT id AS company_id FROM companies WHERE name = ? LIMIT 1",
            [company]
        )

        const { company_id } = company_row[0]

        await pool.execute(
            "INSERT INTO roles (id, role, description, company, created_by, updated_by) VALUES (UUID_TO_BIN(?), ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE role = role",
            [randomUUID(), role, description, company_id, admin_id, admin_id]
        )

        console.log("Admin Role checked")
    } catch (error) {
        throw new AppError(`Falha ao criar role Administrador: ${error}`, 500)
    }
}

export default roleSeed