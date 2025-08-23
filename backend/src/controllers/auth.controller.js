import User from "../models/user.js"
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import { z } from 'zod'
dotenv.config({ quiet: true })

const jwtsecret = process.env.JWT_SECRET


const userSchema = z.object({
    name: z.string().min(1).max(30),
    email: z.email(),
    password: z.string().min(6)
})


const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(6)
})

async function register(req, res) {
    const { name, email, password } = req.body

    const result = userSchema.safeParse({ name, email, password });

    if (!result.success) {
        return res.status(403).send("Invalid Creadentials")
    }

    const isExist = await User.findOne({ email: email }).lean()

    if (isExist) {
        return res.status(400).send("User already exist")
    }
    const newUser = await User.create({
        name,
        email,
        password
    })

    const token = jwt.sign({ id: newUser._id, name: newUser.name, email: newUser.email }, jwtsecret)

    return res.status(200).json({
        success: true,
        token: token
    })
}

async function login(req, res) {
    const { email, password } = req.body
    const result = loginSchema.safeParse({ email, password })
    if (!result.success) {
        return res.status(403).send("Password is too short!!")
    }
    const user = await User.findOne({ email: email })
    if (!user) {
        return res.status(404).send('User not found')
    }

    const isMatch = await user.comparePassword(password)
    
    if (!isMatch) {
        return res.status(400).send('Password is incorrect')
    }

    const token = jwt.sign({ id: user._id, name: user.name, email: user.email }, jwtsecret)

    return res.status(200).json({
        success: true,
        token: token
    })

}

async function me(req, res) {
    const user = req.user
    res.status(200).json({
        success: true,
        user: user
    })
}

export {
    register,
    login,
    me
}