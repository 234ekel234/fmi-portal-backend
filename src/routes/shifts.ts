import { Router } from 'express'
import { authenticate } from '../middleware/auth.ts'
import { getAll } from '../controllers/shifts.ts'

const router = Router()

router.get('/', authenticate, getAll)

export default router
