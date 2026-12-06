import pool from "../db.js"
import { randomUUID } from "node:crypto"
import AppError from "../../shared/errors/AppError.js"

const companySeed = async () => {
    try {
        console.log("Criando empresa...")
        
        const id = randomUUID()
        const name = "Mara Fashion"

        await pool.execute(
            "INSERT INTO companies (id, name) VALUES (UUID_TO_BIN(?), ?) ON DUPLICATE KEY UPDATE name = name",
            [id, name]
        )

        console.log("Empresa criada...")
    } catch (error) {
        throw new AppError(`Falha ao criar empresa: ${error}`, 500)
    }
}

export default companySeed