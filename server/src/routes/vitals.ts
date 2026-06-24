import { Router } from 'express'
import {
  getAll,
  getOne,
  create,
  update,
  remove,
  getStats,
} from '../controllers/vitals'
import { validateVital } from '../middleware/validate'

const router = Router()

// /stats MUST come before /:id — Express matches in declaration order
router.get('/stats', getStats)
router.get('/', getAll)
router.post('/', validateVital, create)
router.get('/:id', getOne)
router.put('/:id', validateVital, update)
router.delete('/:id', remove)

export default router
