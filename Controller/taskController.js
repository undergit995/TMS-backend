import { taskModel } from "../Model/taskModel.js";

export async function taskPost(req, res) {
  try {
    let id = req.uId;
    let body = req.body;
    // let duplicate = await taskModel.find({ task: body.task,uId:id });
    // console.log(body);
    
    // if (duplicate.task.toLocaleLowerCase()==body.task.toLocaleLowerCase()) {
    //   res.status(409).json({
    //     message: "Task already exists",
    //   });
    //     return
    // }
    await taskModel.create({ ...body, uId: id });
    let data = await taskModel.find({ uId: id });
    // console.log(data);
    res.status(201).json(data);
  } catch (Err) {
    res.json({
      message: Err.message,
    });
  }
}

export async function taskPut(req, res) {
  try {
    let id = req.params.id;
    let body = req.body;
    let uid = req.uId;
    await taskModel.findByIdAndUpdate(id, body);
    let data = await taskModel.find({ uId: uid });
    res.status(200).json(data);
  } catch (Err) {
    res.status(500).json({
      message: Err.message,
    });
  }
}

export async function taskDel(req, res) {
  try {
    let id = req.params.id;
    // let uid = req.uId;
    let down = await taskModel.findByIdAndDelete(id);
    // let data = await taskModel.find({ uId: uid });
    // console.log(data);
    res.status(200).json({message:"Deleted Successfully"});
  } catch (Err) {
    res.status(500).json({     
      message: Err.message,
    });
  }
}

export async function taskGet(req, res) {
  try {
    let uid = req.uId;
    let data = await taskModel.find({ uId: uid });
    console.log(data);
    res.status(200).json(data);
  } catch (Err) {
    res.status(500).json({
      message: Err.message,
    });
  }
}