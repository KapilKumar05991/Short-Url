import mongoose from "mongoose"

const urlSchema = new mongoose.Schema({
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    shortId: { type: String, required: true, unique: true, index: true },
    url: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    expireAt: { type: Date, default: null }
})

const Url = mongoose.model("Url", urlSchema)

export default Url