import jwt from 'jsonwebtoken'
export default function generateToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET || 'change-this-in-production', { expiresIn: '7d' })
}
