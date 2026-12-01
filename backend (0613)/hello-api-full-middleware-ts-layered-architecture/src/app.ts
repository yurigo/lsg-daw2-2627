import express from 'express'
import baseV1Router from './routes/base.v1.route.js'
import { myPoweredBy } from './middlewares/validateHeaders.middleware.js'

const app = express()

app.disable('x-powered-by')
app.use(myPoweredBy)
app.use(express.json())
app.use('/api/v1', baseV1Router)

app.get('/', (_req, res) => res.send('Hello World!'))
app.get('/a', (_req, res) => res.send('a'))
app.get('/b', (_req, res) => res.send('b'))

export default app
