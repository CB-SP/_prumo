import pool from "../db.js"
import { randomUUID } from "node:crypto"
import AppError from "../../shared/errors/AppError.js"

const roleSeeder = async () => {
    try {
        console.log("Criando role...")

        const id = randomUUID();
        const role = "Administrador";

        await pool.execute(
            "INSERT INTO roles (id, role) VALUES (uuid_to_bin(?), ?) ON DUPLICATE KEY UPDATE role = role",
            [id, role]
        )

        console.log("Role criado com sucesso...")
    } catch (error) {
        throw new AppError(`Falha ao criar role Administrador: ${error}`, 500)
    }
}

export default roleSeeder