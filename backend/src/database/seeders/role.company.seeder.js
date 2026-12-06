import pool from "../db.js"
import { randomUUID } from "node:crypto"
import AppError from "../../shared/errors/AppError.js"

const roleCompanySeed = async () => {
    try {
        console.log("Ligando...")

        const id = randomUUID()

        const [role_rows] = await pool.execute(
            "SELECT id AS role FROM roles WHERE role = 'Administrador' LIMIT 1"
        )

        const { role } = role_rows[0]

        const [company_rows] = await pool.execute(
            "SELECT id AS company FROM companies WHERE name = 'Mara Fashion' LIMIT 1"
        )

        const { company } = company_rows[0]

        await pool.execute(
            "INSERT INTO roles_companies (id, role, company) VALUES (UUID_TO_BIN(?), ?, ?) ON DUPLICATE KEY UPDATE role = role, company = company",
            [id, role, company]
        )

        console.log("Ligação feita...")
    } catch (error) {
        throw new AppError(`Falha ao adicionar role à empresa: ${error}`, 500)
    }
}

export default roleCompanySeed