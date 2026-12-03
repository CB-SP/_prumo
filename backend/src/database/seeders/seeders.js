import "dotenv/config"
import roleSeeder from "./role.seeder.js"
import companySeed from "./company.seeder.js"
import adminSeed from "./admin.seeder.js"
import roleCompanySeed from "./role.company.seeder.js"

const runSeeders = async () => {
    console.log("A executar seeders...")

    await roleSeeder()
    await companySeed()
    await adminSeed()
    await roleCompanySeed()

    console.log("Seeders executados com sucesso...")
}

runSeeders()