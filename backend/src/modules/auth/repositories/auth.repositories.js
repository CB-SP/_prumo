import pool from "../../../database/db.js"

export const findByEmail = async (email) => {
    const [rows] = await pool.execute(
        "SELECT bin_to_uuid(u.id) AS id, u.avatar, name, r.role, u.type, u.password AS hash FROM users AS u JOIN roles AS r ON u.role = r.id WHERE email = ? AND status != 'disabled' AND u.deleted_at IS null LIMIT 1",
        [email]
    )

    return rows[0]
}