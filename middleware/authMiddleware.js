import jwt from 'jsonwebtoken'
import { failure } from '../utils/responseHandler.js'

export default function authenticateToken(req, res, next) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '')
  if (!token) return failure(res, 'Sign in to submit an accusation.', 401)

  jwt.verify(token, process.env.JWT_SECRET || 'change-this-in-production', (error, user) => {
    if (error) return failure(res, 'Your session is invalid or expired. Please sign in again.', 401)
    req.user = user
    next()
  })
}
