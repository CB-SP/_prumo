import pool from "../db.js"
import { randomUUID } from "node:crypto"
import AppError from "../../shared/errors/AppError.js"
import { COMPANY_NAME, DEFAULT_MODULE } from "../../config/config.js"

const moduleCompanySeed = async () => {
    try {
        const id = randomUUID()

        const [company] = await pool.execute(
            "SELECT id AS company_id FROM companies WHERE name = ? LIMIT 1",
            [COMPANY_NAME]
        )

        const { company_id } = company[0]

        const [module_row] = await pool.execute(
            "SELECT id AS module_id FROM modules WHERE module = ? LIMIT 1",
            [DEFAULT_MODULE]
        )

        const { module_id } = module_row[0]

        await pool.execute(
            "INSERT INTO modules_companies (id, module, company) VALUES (UUID_TO_BIN(?), ?, ?) ON DUPLICATE KEY UPDATE module = module, company = company",
            [id, module_id, company_id]
        )

        console.log("Module - Company checked")
    } catch (error) {
        throw new AppError(`Falha ao associar módulo à empresa`, 500)
    }
}

export default moduleCompanySeed