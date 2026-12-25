import express from 'express'
import dns from 'dns'
import dotenv from "dotenv"
dotenv.config()
import connectDB from './config/db.js';
import authRouter from './routes/auth.routes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';

const port = process.env.PORT || 5000
const app = express();
app.use(cors({
    origin:"http:\\localhost:5173",
    credentials:true 
}))
app.use(express.json());
app.use(cookieParser())

app.use("/api/auth", authRouter)  //--> iska matlab hai ki jo hamara route hai jisko export kiya waha se uske sabhi api ke aage /api/auth lga do 

dns.setServers(['1.1.1.1', '8.8.8.8']);


connectDB();


app.listen(port, () => {
    console.log(`server started at ${port}`)
});
