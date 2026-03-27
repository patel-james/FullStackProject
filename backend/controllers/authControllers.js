import pool from '../connection/db.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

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

export const login = async (req,res) => {
    const {email, password} = req.body

    if(!email || !password) {
        return res.status(400).json({msg: "All feilds are required"})
    }

    const [result] = await pool.query("SELECT * FROM users WHERE email = ?", [email])

    if(result.length === 0){
        return res.status(400).json({msg: "Invalid credentials"})
    }
    const user = result[0]

    const match = await bcrypt.compare(password, user.password_hash)

    if(!match){
        return res.status(400).json({msg: "Invalid credentials"})
    }

    const token = jwt.sign({id: user.id, email: user.email}, process.env.seceret,{expiresIn: "10m"} )

    return res.status(200).json({msg: "Welcome " + user.name, user: {
        id: user.id,
        name: user.name,
        email: user.email,
        favorite_team: user.favorite_team
    }, token: token})
}

export const getFavTeam = async(req,res) => {

    const email = req.user.email

    const [result] = await pool.query("SELECT * FROM users WHERE email = ?", [email])

    const user = result[0]

    return res.status(200).json({favorite_team: user.favorite_team})
}