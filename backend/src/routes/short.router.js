import { redirectUrl, shortURL, recentUrls, deleteUrl } from "../controllers/short.controller.js"
import express from 'express'
import authMiddleware from "../middlewares/auth.middleware.js"

const shortRouter = express.Router()

shortRouter.post('/', shortURL)
shortRouter.get('/urls', authMiddleware, recentUrls)
shortRouter.get('/:shortId', redirectUrl)
shortRouter.delete('/:shortId', authMiddleware, deleteUrl)


export default shortRouter