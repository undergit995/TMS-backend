import mongoose from "mongoose";

const userCollection = new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    age:Number,
    course:String,
    isVerified:{
        type:Boolean,
        default:false
    },
    otp:{type:Number,
        default:null
    },
    role:{
        type:String,
        default:"user",
        enum:["user","admin"]
    },
    photo:{type:String,
        default:null
    },
    refreshToken:String
})

export const userModel=mongoose.model('user',userCollection)