import mongoose from 'mongoose'

const urlSchema = new mongoose.Schema({
    orginalUrl: {
        type: String
    },
    shortUrl: {
        type: String
    },
    totalClicks: {
        type: Number
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    lastClickedAt: {
        type: Date,
        default: Date.now
    }
})
export default mongoose.model("UrlShorten", urlSchema);