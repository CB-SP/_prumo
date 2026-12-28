import "dotenv/config"
import roleSeed from "./role.seeder.js"
import companySeed from "./company.seeder.js"
import adminSeed from "./admin.seeder.js"
import userRoleSeed from "./user.role.seeder.js"
import moduleSeed from "./module.seeder.js"
import moduleCompanySeed from "./module.company.seeder.js"
import permissionsSeed from "./permissions.seeder.js"

const runSeeds = async () => {
    await adminSeed()
    await companySeed()
    await roleSeed()
    await userRoleSeed()
    await moduleSeed()
    await moduleCompanySeed()
    await permissionsSeed()

    console.log("Seeders checked")
}

runSeeds()