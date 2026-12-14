import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { databaseReady } from './config/database.js'
import authRoutes from './routes/authRoutes.js'
import caseRoutes from './routes/caseRoutes.js'
import suspectRoutes from './routes/suspectRoutes.js'
import clueRoutes from './routes/clueRoutes.js'
import accusationRoutes from './routes/accusationRoutes.js'
import progressRoutes from './routes/progressRoutes.js'
import leaderboardRoutes from './routes/leaderboardRoutes.js'

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
app.use('/api/auth', authRoutes)
app.use('/api/cases', caseRoutes)
app.use('/api/suspects', suspectRoutes)
app.use('/api/clues', clueRoutes)
app.use('/api/accusations', accusationRoutes)
app.use('/api/progress', progressRoutes)
app.use('/api/leaderboard', leaderboardRoutes)

const port = process.env.PORT || 5000
await databaseReady
app.listen(port, () => console.log(`Detective backend listening on http://localhost:${port}`))
