import pool from "../db.js"
import { randomUUID } from "node:crypto"
import bcrypt from "bcrypt"
import fs from "fs/promises"
import AppError from "../../shared/errors/AppError.js"
import { ADMIN_PASSWORD } from "../../config/config.js"

const adminSeed = async () => {
    try {
        const [ { name, email, status, type } ] = JSON.parse(await fs.readFile("src/database/factories/admin.json", "utf-8"))
        const password = await bcrypt.hash(ADMIN_PASSWORD, 8)

        await pool.execute(
            "INSERT INTO users (id, name, email, password, status, type) VALUES (UUID_TO_BIN(?), ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE email = email",
            [randomUUID(), name, email, password, status, type]
        )

        console.log("Admin checked")
    } catch (error) {
        throw new AppError(`Falha ao criar Administrador: ${error}`, 500)
    }
}

export default adminSeed