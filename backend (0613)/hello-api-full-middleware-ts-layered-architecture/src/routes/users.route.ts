import express from 'express'
import { miPrimerMiddleware } from '../middlewares/miPrimerMiddleware.middleware.js'
import UsersController from '../controllers/users.controller.js'

const router = express.Router()
const uc = new UsersController()

router.use(miPrimerMiddleware)
router.get('/', uc.getAllUsers)
router.get('/:ID', uc.getUser)
router.post('/', uc.insertUser)
router.put('/:ID', uc.updateUser)
router.delete('/:ID', uc.deleteUser)

export default router
