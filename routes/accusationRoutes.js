import { Router } from 'express'
import { submitAccusation } from '../controllers/accusationController.js'
import authenticateToken from '../middleware/authMiddleware.js'
const router = Router()
router.post('/', authenticateToken, submitAccusation)
export default router
