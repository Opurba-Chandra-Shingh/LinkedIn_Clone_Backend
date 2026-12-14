import express from "express";
import dotenv from "dotenv";
import cors from 'cors';
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import authRoute from "./routes/auth.routes.js";
import userRoute from "./routes/user.routes.js";
import postRoute from "./routes/post.routes.js";
import connectionRoute from "./routes/connection.routes.js";
dotenv.config();
const app = express();



//env values
const port = process.env.PORT || 5000;


//middlewares
app.use(express.json());
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));
app.use(cookieParser());

app.use('/api/auth', authRoute);
app.use('/api/user', userRoute);
app.use('/api/post', postRoute);
app.use('/api/connection', connectionRoute);

app.get('/', (req, res)=>{
    res.send("Server Started");
})

app.listen(port, (req, res)=>{
    connectDB();
    console.log(`server is running at ${port}`);
})