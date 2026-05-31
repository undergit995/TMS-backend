import { taskModel } from "../Model/taskModel.js"
import { userModel } from "../Model/userModel.js"


export const allUser =async(req,res)=>{
    try{
    // let email = req.params.id
    let userOne=await userModel.find({role:"user"})
    res.status(200).json({
        message:"Data retrieved",
        data:userOne
    })
    }
    catch(Err){
    res.status(500).json({
        message:Err.message
    })
    }
}

export async function userTaskDel(req, res) {
  try {
    let id = req.params.id;
    // let uid = req.uId;
    let down = await taskModel.deleteMany({uId:id});
    // let data = await taskModel.find({ uId: uid });
    // console.log(data);
    res.status(200).json({message:"Deleted Successfully"});
  } catch (Err) {
    res.status(500).json({
      message: Err.message,
    });
  }
}