import express from 'express'
import cors from 'cors'
import { urlencoded } from 'express'
import tms from './config/db.js'
import route from './Routes/userRoute.js'
import routes from './Routes/adminRoute.js'
import dotenv from 'dotenv';
import dom from './Routes/taskRoute.js';
import { adminMi, userMi } from './Middleware/userMid.js'
import cookieParser from 'cookie-parser'
dotenv.config()
import details from './config/multer.js'
import multer from 'multer'
import { userPost } from './Controller/useController.js'

const domain=express()
tms()

domain.use(express.json())
domain.use(cookieParser())
domain.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))
domain.use(express.static('uploads'))
domain.use('/routePath',details.single('file'),route)
domain.use('/routerPath',userMi,dom)
domain.use('/adminPath',adminMi , routes)

domain.get("/",(req,res)=>{
    res.send("home")
})


// domain.post('/dat',details.single('file'),(req,res)=>{
//     console.log(req.body);
    
//     res.send("yea")
// })

domain.listen(7000,()=>{console.log("server 7000 is running");
})
