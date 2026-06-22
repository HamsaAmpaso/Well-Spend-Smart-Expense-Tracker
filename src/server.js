import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './db.js';
import { centralizedError } from './centralizedError.js';
import { route } from './routes.js';
const app = express();
app.use(express.json());
app.use(cors());
app.use('/api', route);
app.use(centralizedError);
dotenv.config();
const port = process.env.SERVER_PORT;

async function startServer(p){
    try{
      await connectDB();
      app.listen(p, ()=>{
      console.log("Well Spend server is running in port: " + p);
      })
    }catch(err){
      console.error("Failed to start application:", err.message);
      process.exit(1);
    }
}
startServer(port);

