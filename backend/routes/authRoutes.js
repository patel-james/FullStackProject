import express from 'express'
import {asyncHandler, authMiddleware} from '../middleware/middlewares.js'
import {getAllUsers, signUp, login, getFavTeam} from '../controllers/authControllers.js'
const router = express.Router()

router.get('/users', asyncHandler(getAllUsers))
router.post('/auth/signup', asyncHandler(signUp))
router.post('/auth/login', asyncHandler(login))
router.get('/myteam', authMiddleware, asyncHandler(getFavTeam))


export default router


