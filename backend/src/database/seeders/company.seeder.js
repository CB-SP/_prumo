import pool from "../db.js"
import { randomUUID } from "node:crypto"
import fs from "fs/promises"
import AppError from "../../shared/errors/AppError.js"

const companySeed = async () => {
    try {
        const [ { name }] = JSON.parse(await fs.readFile("src/database/factories/admin.json", "utf-8"))
        const [ { company} ] = JSON.parse(await fs.readFile("src/database/factories/company.json", "utf-8"))

        const [admin] = await pool.execute(
            "SELECT id AS admin_id FROM users WHERE name = ? LIMIT 1",
            [name]
        )

        const { admin_id } = admin[0]

        await pool.execute(
            "INSERT INTO companies (id, name, created_by, updated_by) VALUES (UUID_TO_BIN(?), ?, ?, ?) ON DUPLICATE KEY UPDATE name = name",
            [randomUUID(), company, admin_id, admin_id]
        )

        console.log("Company checked")
    } catch (error) {
        throw new AppError(`Falha ao criar empresa: ${error}`, 500)
    }
}

export default companySeed