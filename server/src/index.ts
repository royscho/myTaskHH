import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

app.get('/health', (_req, res) => res.json({ ok: true }))

// Vitals router mounted in Task 3
export default app

if (require.main === module) {
  app.listen(3000, () => console.log('Server running on http://localhost:3000'))
}
