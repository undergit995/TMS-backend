import mongoose from 'mongoose';

export default async function tms(params) {
    try{
        await mongoose.connect(process.env.DB_URL)
        console.log("Connected");
    }
    catch(Err){
        console.log(Err.message);
    }
}


