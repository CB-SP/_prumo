import pool from "../db.js"
import AppError from "../../shared/errors/AppError.js"
import { randomUUID } from "node:crypto"
import fs from "fs/promises"

const permissionsSeed = async () => {
    try {
        const permissions = JSON.parse(await fs.readFile("src/database/factories/permissions.json", "utf-8"))

        const [modules] = await pool.execute(
            "SELECT id, module FROM modules"
        )

        for (const mo_dule of modules) {
            for (const element of permissions) {
                if (element.module === mo_dule.module) {
                    await pool.execute(
                        "INSERT INTO permissions (id, permission, module, description) VALUES (UUID_TO_BIN(?), ?, ?, ?) ON DUPLICATE KEY UPDATE permission = permission",
                        [randomUUID(), element.permission, mo_dule.id, element.description]
                    )
                }
            }
        }

        console.log("Module - Permission checked")
    } catch (error) {
        throw new AppError(`Falha ao salvar permissões do sistema ${error}`, 500)
    }
}

export default permissionsSeed