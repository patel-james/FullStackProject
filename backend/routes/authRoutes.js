import express from 'express'
import {asyncHandler} from '../middleware/middlewares.js'
import {getAllUsers} from '../controllers/authControllers.js'
const router = express.Router()

router.get('/users', asyncHandler(getAllUsers))

export default router


