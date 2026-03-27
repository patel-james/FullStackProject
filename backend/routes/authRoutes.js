import express from 'express'
import {asyncHandler} from '../middleware/middlewares.js'
import {getAllUsers, signUp} from '../controllers/authControllers.js'
const router = express.Router()

router.get('/users', asyncHandler(getAllUsers))
router.post('/auth/signup', asyncHandler(signUp))

export default router


