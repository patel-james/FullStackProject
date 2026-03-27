import pool from '../connection/db.js'
import bcrypt from 'bcrypt'

export const getAllUsers = async(req , res) => {
    const [row] = await pool.query("SELECT * FROM users;")
    return res.status(200).json(row)
}

export const signUp = async (req, res) => {
    const {name, email, password, favorite_team} = req.body

    if(!name || !email || !password || !favorite_team) {
        return res.status(400).json({msg: "All fields are required"})
    }

    const password_hash = await bcrypt.hash(password, 10)

    const [result] = await pool.query("INSERT INTO users (name, email, password_hash, favorite_team) values (?,?,?,?)", 
        [name, email, password_hash, favorite_team])
    
    if(result.affectedRows === 1){
        return res.status(200).json({msg: "User Created Successfully", Id : "user id: " + result.insertId})
    }
}