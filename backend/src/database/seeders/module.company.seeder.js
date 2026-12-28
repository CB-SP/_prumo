import pool from "../db.js"
import { randomUUID } from "node:crypto"
import fs from "fs/promises"
import AppError from "../../shared/errors/AppError.js"

const moduleCompanySeed = async () => {
    try {
        const [ { company } ] = JSON.parse(await fs.readFile("src/database/factories/company.json"))
        const modules = JSON.parse(await fs.readFile("src/database/factories/modules.json", "utf-8"))
        const module_name = modules[0].module

        const [company_row] = await pool.execute(
            "SELECT id AS company_id FROM companies WHERE name = ? LIMIT 1",
            [company]
        )

        const { company_id } = company_row[0]

        const [module_row] = await pool.execute(
            "SELECT id AS module_id FROM modules WHERE module = ? LIMIT 1",
            [module_name]
        )

        const { module_id } = module_row[0]

        await pool.execute(
            "INSERT INTO modules_companies (id, module, company) VALUES (UUID_TO_BIN(?), ?, ?) ON DUPLICATE KEY UPDATE module = module, company = company",
            [randomUUID(), module_id, company_id]
        )

        console.log("Module - Company checked")
    } catch (error) {
        throw new AppError(`Falha ao associar módulo à empresa: ${error}`, 500)
    }
}

export default moduleCompanySeed