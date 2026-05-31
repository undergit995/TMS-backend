import mongoose from "mongoose";

const taskCollection=new mongoose.Schema({
    task:String,
    uId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    }
})
export const taskModel=mongoose.model('task',taskCollection)
