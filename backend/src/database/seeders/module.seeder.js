import pool from "../db.js"
import { randomUUID } from "node:crypto"
import AppError from "../../shared/errors/AppError.js"
import { DEFAULT_MODULE } from "../../config/config.js"

const moduleSeed = async () => {
    try {
        const id = randomUUID()
        const description = "Módulo destinado à gestão das operações administrativas, permitindo organizar informações, acompanhar atividades, gerir recursos e supervisionar os processos internos da empresa."

        await pool.execute(
            "INSERT INTO modules (id, module, description) VALUES (UUID_TO_BIN(?), ?, ?) ON DUPLICATE KEY UPDATE module = module",
            [id, DEFAULT_MODULE, description]
        )

        console.log("Module checked")
    } catch (error) {
        throw new AppError(`Falha ao adicionar módulo: ${error}`, 500)
    }
}

export default moduleSeed