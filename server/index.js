import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors' 
import dataRoute from '../server/routes/dataRoutes.js'
import connectDB from './config/db.js'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json()) 

app.use("/api/datas",dataRoute)

connectDB()

const PORT = process.env.PORT || 5000 

// http://localhost:500/api/datas
app.listen(PORT,()=>{
  
    console.log(`server connected succfully http://localhost${PORT}`);
    
     
})