import express from 'express'
import { taskDel, taskGet, taskPost, taskPut } from '../Controller/taskController.js'
import { commonMi, userMi } from '../Middleware/userMid.js'
const route1 = express.Router()

route1.post('/taskOne',userMi,taskPost)

route1.get('/getTask',userMi,taskGet)

route1.put('/putTask/:id',userMi,taskPut)

route1.delete('/delTask/:id',commonMi,taskDel)

export default route1