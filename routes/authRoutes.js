import { Router } from 'express'
import { register, login, profile, assignDetective } from '../controllers/authController.js'
import authenticateToken from '../middleware/authMiddleware.js'
const router = Router()
router.post('/register', register)
router.post('/login', login)
router.put('/detective', authenticateToken, assignDetective)
router.get('/profile', profile)
export default router
