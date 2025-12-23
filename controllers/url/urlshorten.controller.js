import { nanoid } from "nanoid";
import { validationResult } from "express-validator";
import UrlModel from "../../models/Url.model..js";
export const urlShorten = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: errors.array()[0].msg });
        }
        const { orginalUrl } = req.body;
        req.session.generateUrl = orginalUrl;
        const shortId = nanoid(10);
        await UrlModel.create({
            orginalUrl,
            shortUrl: shortId,
            totalClicks: 0,
        });
        const newUrl = `${req.protocol}://${req.get("host")}/${shortId}`;
        req.session.shortedUrl = newUrl;
        res.status(201).json({
            shortUrl: newUrl,
            orginalUrl,
        });
    } catch (error) {
        console.log(error.message);
    }
};

export const shorten_Url = (req, res) => {
    if (req.session.generateUrl && req.session.shortedUrl) {
        res.status(201).json({
            url: req.session.generateUrl,
            shortUrl: req.session.shortedUrl,
        });
    } else {
        res.send("Error");
    }
};
