import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

export const asyncHandler = (fn) => (req,res,next) => {
    Promise.resolve(fn(req,res,next)).catch(next)
}

export const authMiddleware = (req,res, next) => {
    const authHeader = req.headers.authorization

    if(!authHeader){
        return res.status(400).json({msg: "Must provide token in the authorization header"})
    }

    const token = authHeader.split(" ")[1]

    try{
        const decode = jwt.verify(token, process.env.seceret)
        req.user = decode
        next()
    }

    catch (err) {
        console.error(err)
        return res.status(500).json({error: "Something went wrong"})
    }

}