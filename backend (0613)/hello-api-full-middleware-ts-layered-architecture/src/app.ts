import express from 'express'
import { PORT } from './config/config.js'

import baseV1Router from './routes/base.v1.route.js'

const app = express()

app.use('/api/v1/', baseV1Router)

// Start listening for HTTP requests on the configured local port.
app.listen(PORT, () => {
  console.log(`Example app listening on port http://localhost:${PORT}`)
  // prettier-ignore
  console.log(`Example app listening on port http://localhost:${PORT}/api/v1/users`)
  // prettier-ignore
  console.log(`Example app listening on port http://localhost:${PORT}/api/v1/restaurants`)
})
