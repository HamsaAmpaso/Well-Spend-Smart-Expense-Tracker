import pg from 'pg';
import dotenv from 'dotenv';
dotenv.config();
const {Pool} = pg;
export const pool = new Pool({
   host: process.env.HOST,
   port: process.env.PORT,
   user: process.env.USER,
   password: process.env.PASSWORD,
   database: process.env.DATABASE
});

export async function connectDB(){
    try{
        await pool.connect();
        
        
    }catch(err){
        console.log(err);
    }
} 