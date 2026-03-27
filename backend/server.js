import express from 'express'
import cors from 'cors'
const app = express()
const PORT = 8000
import router from './routes/authRoutes.js'

app.use(cors({origin: "http://localhost:5173"}))
app.use(express.json())
app.use('/api', router)

app.use((err, req,res,next) => {
    console.error(err)
    res.status(err.status || 500).json({error: err.message || "Something went wrong"})
})

app.listen(PORT, () => {
    console.log(`The server is running at http://localhost:${PORT}`)
})