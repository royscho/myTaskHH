import express from 'express'
import cors from 'cors'
import vitalsRouter from './routes/vitals'
import { errorHandler } from './middleware/errorHandler'

const app = express()
app.use(cors())
app.use(express.json())
app.use('/api/vitals', vitalsRouter)
app.get('/health', (_req, res) => res.json({ ok: true }))
app.use(errorHandler)

export default app

if (require.main === module) {
  app.listen(3000, () => console.log('Server running on http://localhost:3000'))
}
