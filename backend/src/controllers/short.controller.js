import { nanoid } from "nanoid"
import Url from "../models/url.js"
import z from "zod"
import path from "path"
import { __dirname } from "../index.js"

const urlSchema = z.object({
    user: z.string().optional(),
    originalUrl: z.string(),
    expire: z.string().optional()
})


async function shortURL(req, res) {
    const { originalUrl, user, expire } = req.body

    const result = urlSchema.safeParse({
        user,
        originalUrl,
        expire
    })

    if (!result.success) {
        return res.status(401).send("Url required")
    }

    if (user) {
        const urlExist = await Url.findOne({ url: originalUrl, owner: user }).lean()
        if (urlExist) {
            return res.status(201).json(urlExist)
        }
    } else {
        const urlExist = await Url.findOne({ url: originalUrl, owner: null }).select('-owner').lean()
        if (urlExist) {
            return res.status(201).json(urlExist)
        }
    }


    let count = 6;
    let shortId = nanoid(count)
    let isExist = await Url.findOne({ shortId: shortId }).lean()

    while (isExist) {
        count = count < 9 ? count + 1 : 6;
        shortId = nanoid(count)
        isExist = await Url.findOne({ shortId: shortId }).lean()
    }

    const urlObj = await Url.create({
        shortId,
        url: originalUrl,
        expireAt: expire,
        owner: user
    })

    res.status(200).json(urlObj)
}

async function redirectUrl(req, res) {
    const shortId = req.params.shortId
    const urlObj = await Url.findOne({ shortId: shortId }).lean()

    if (!urlObj || urlObj.expireAt && Date.now() > new Date(urlObj.expireAt).getTime()) {
        return res.status(404).sendFile(path.join(__dirname, "public", 'index.html'))
    }
    res.redirect(urlObj.url)
}

async function deleteUrl(req, res) {
    const shortId = req.params.shortId
    if (!shortId) {
        return res.status(400).send('Short id required!')
    }
    await Url.findByIdAndDelete(shortId)
    return res.status(200).send("Url deleted!")
}

async function recentUrls(req, res) {
    const userId = req.user.id
    const userUrls = await Url.find({
        owner: userId
    }).lean()

    return res.status(200).json({
        success: true,
        urls: userUrls
    })
}

export {
    shortURL,
    redirectUrl,
    recentUrls,
    deleteUrl
}