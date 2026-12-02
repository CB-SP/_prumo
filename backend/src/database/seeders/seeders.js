import "dotenv/config"
import roleSeeder from "./role.seeder.js"
import companySeed from "./company.seeder.js"
import adminSeed from "./admin.seeder.js"

const runSeeders = async () => {
    console.log("A executar seeders...")

    /*await roleSeeder()
    await companySeed()*/
    await adminSeed()

    console.log("Seeders executados com sucesso...")
}

runSeeders()