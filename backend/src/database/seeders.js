import "dotenv/config"
import roleSeeder from "../modules/auth/seeders/role.seeder.js"

const runSeeders = async () => {
    console.log("A executar seeders...")

    await roleSeeder()

    console.log("Seeders executados com sucesso...")
}

runSeeders()