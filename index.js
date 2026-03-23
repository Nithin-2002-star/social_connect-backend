import express from 'express';
import mongoConnection from './db.js';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';

dotenv.config();


const app = express()
app.use(express.json())


mongoConnection();
app.use(cors())

const PORT = process.env.PORT 

// test API(optional)
app.get("/test",(req,res)=>{
        res.send("Hello World")
})

app.use('/auth',authRoutes)
app.listen(PORT,()=>{
    console.log("My new Server Ruuning On " +  PORT)
})


