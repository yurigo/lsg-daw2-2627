import express, { type Router } from 'express'

import usersRouter from './users.route.js'
import restaurantsRouter from './restaurants.route.js'
//
import { validarCabeceras } from '../middlewares/validateHeaders.middleware.js'

const router: Router = express.Router()

router.use('/users', usersRouter)
router.use('/restaurants', validarCabeceras, restaurantsRouter)

export default router
