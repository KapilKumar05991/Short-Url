import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
dotenv.config({ quiet: true })
import path from 'path'
import connectDB from './utils/db.js'
import shortRouter from './routes/short.router.js'
import authRouter from './routes/auth.router.js'
import { fileURLToPath } from 'url'

export const __dirname = path.dirname(fileURLToPath(import.meta.url))

const app = express()
const port = process.env.PORT || 3000


connectDB()

app.use('/static', express.static(path.join(__dirname, 'public')))

app.use(express.json())
app.use(cors())

app.use('/auth', authRouter)
app.use('/short', shortRouter)
app.get('/health', (req, res) => {
  res.send({ status: "ok", time: Date.now() })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
