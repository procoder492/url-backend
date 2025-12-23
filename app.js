import express from 'express';
import cors from 'cors';
import urlRoutes from './routes/url/index.js';
import dotenv from 'dotenv';
dotenv.config();
import session from 'express-session';
import MongoStore from 'connect-mongo';
import { urlRedirect } from './controllers/url/redirect.url.controller.js';
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// session
app.use(
    session({
        secret: process.env.SECRET_KEY,
        resave: false,
        saveUninitialized: false,
        store: MongoStore.create({
            mongoUrl: process.env.MONGO_URI,
            collectionName: 'session'
        }),
        cookie: {
            maxAge: 1000 * 60 * 60
        }
    })
)

//urlRoutes
app.use('/api', urlRoutes);

//redirectUrl
app.use('/:id', urlRedirect);

// error page handling
app.use((req, res, next) => {
    res.status(404).json({ message: 'Not Page Found!' });
});

// server error handling
app.use((error, req, res, next) => {
    if (error) {
        res.status(500).json({ message: 'Server Error!' })
    }
});
export default app;