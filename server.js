import mongoose from "mongoose";
import app from "./app.js";
import dotenv from 'dotenv';
dotenv.config();
const PORT = process.env.PORT;
const MONGO = process.env.MONGO_URI;
async function server() {
    try {
        await mongoose.connect(MONGO)
        console.log('Mongo DB connected');
        app.listen(PORT, '0.0.0.0', () => {
            console.log('Server is Running on PORT', PORT);
        });
    } catch (error) {
        console.log('Failed to connect MONGO DB');
        console.error(error);
        process.exit(1);
    }
}

server();