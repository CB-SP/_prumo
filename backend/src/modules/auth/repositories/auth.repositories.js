import pool from "../../../database/db.js"

export const findByEmail = async (email) => {
    const [rows] = await pool.execute(
        "SELECT BIN_TO_UUID(u.id) AS id, u.avatar, u.name, r.role, u.type, u.password AS hash FROM users AS u JOIN roles AS r ON u.role = r.id WHERE email = ? AND status != 'disabled' AND u.deleted_at IS null LIMIT 1",
        [email]
    )

    return rows[0]
}

export const saveRefreshTokenHash = async (refresh_token_id, user_id, refresh_token_hash, expires_at) => {
    const [rows] = await pool.execute(
        "INSERT INTO user_sessions (id, user, refresh_token, expires_at) VALUES (UUID_TO_BIN(?), UUID_TO_BIN(?), ?, ?)",
        [refresh_token_id, user_id, refresh_token_hash, expires_at]
    )

    return rows.affectedRows
}

export const refresh = async (refresh_token_user_id) => {
    const [rows] = await pool.execute(
        "SELECT BIN_TO_UUID(u.id) as user_id, u.avatar AS user_avatar, u.name AS user_name, r.role AS user_role, u.type AS user_type, us.id AS refresh_token_id, us.refresh_token AS refresh_token_hash FROM users AS u JOIN roles AS r ON r.id = u.role JOIN user_sessions AS us ON u.id = us.user WHERE user = UUID_TO_BIN(?) AND revoked_at IS NULL AND expires_at > NOW()",
        [refresh_token_user_id]
    )

    return rows[0]
}

export const revokeRefreshToken = async (refresh_token_id) => {
    const [rows] = await pool.execute(
        "UPDATE user_sessions SET revoked_at = current_timestamp WHERE id = ?",
        [refresh_token_id]
    )

    return rows.affectedRows
}