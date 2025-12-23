import express from 'express';
import { shorten_Url, urlShorten } from '../../controllers/url/urlshorten.controller.js';
import { trackCounter } from '../../controllers/url/track.url.controller.js';
import { urlValidation } from '../../validation/url.valid.js';
const urlShortenRoute = express.Router();

urlShortenRoute.post("/url-shorten", urlValidation, urlShorten);
urlShortenRoute.get("/url-shorten", shorten_Url);
urlShortenRoute.get("/track_url", trackCounter);
export default urlShortenRoute;