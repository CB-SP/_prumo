import "dotenv/config"
import roleSeeder from "./role.seeder.js"
import companySeed from "./company.seeder.js"

const runSeeders = async () => {
    console.log("A executar seeders...")

    await roleSeeder()
    await companySeed()

    console.log("Seeders executados com sucesso...")
}

runSeeders()