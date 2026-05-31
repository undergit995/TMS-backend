import express from 'express';
import { allUser, userTaskDel } from '../Controller/adminController.js'

const route = express.Router()


route.get('/all',allUser)
route.delete('/delTask/:id',userTaskDel)



export default route
