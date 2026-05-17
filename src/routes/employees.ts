import { Router } from 'express'
import { authenticate } from '../middleware/auth.ts'
import { getAll, getOne, create, update, remove } from '../controllers/employees.ts'

const router = Router()

router.get('/', authenticate, getAll)
router.get('/:id', authenticate, getOne)
router.post('/', authenticate, create)
router.patch('/:id', authenticate, update)
router.delete('/:id', authenticate, remove)

export default router
