import dotenv from 'dotenv'
dotenv.config({ quiet: true })
import jwt from 'jsonwebtoken'

const jwtsecret = process.env.JWT_SECRET

async function authMiddleware(req, res, next) {
    const headers = req.headers.authorization
    const token = headers?.split(' ')[1]

    if (!token) {
        return res.status(401).send("Forbidden unauthenticated")
    }
    try {
        const decoded = await jwt.verify(token, jwtsecret)
        req.user = decoded
        next()
    } catch (error) {
        return res.status(401).send("Invalid token")
    }

}

export default authMiddleware