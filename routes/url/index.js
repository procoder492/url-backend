import express from 'express';
import urlShortenRoute from './urlshorten.route.js';
const router = express.Router();
router.use(urlShortenRoute);
export default router;