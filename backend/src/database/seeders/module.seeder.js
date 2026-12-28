import pool from "../db.js"
import { randomUUID } from "node:crypto"
import fs from "fs/promises"
import AppError from "../../shared/errors/AppError.js"

const moduleSeed = async () => {
    try {
        const modules = JSON.parse(await fs.readFile("src/database/factories/modules.json", "utf-8"))

        for (const element of modules) {
            await pool.execute(
                "INSERT INTO modules (id, module, description) VALUES (UUID_TO_BIN(?), ?, ?) ON DUPLICATE KEY UPDATE module = module",
                [randomUUID(), element.module, element.description]
            )
        }

        console.log("Module checked")
    } catch (error) {
        throw new AppError(`Falha ao adicionar módulo: ${error}`, 500)
    }
}

export default moduleSeed