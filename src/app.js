import dotenv from 'dotenv';
dotenv.config({path:'./.env'});
import express from 'express';



const app = express();
app.use(express.json());

export {app};