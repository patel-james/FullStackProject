import pool from '../connection/db.js'

export const getAllUsers = async(req , res) => {
    const [row] = await pool.query("SELECT * FROM users;")
    return res.status(200).json(row)
}

