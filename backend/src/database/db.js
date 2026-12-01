import mysql2 from "mysql2/promise"
import { DBNAME, DBHOST, DBPASSWORD, DBUSER } from "../config/config.js"

const pool = mysql2.createPool({
    host: DBHOST,
    user: DBUSER,
    password: DBPASSWORD,
    database: DBNAME
})

console.log("Database connected!")

export default pool