import jwt from "jsonwebtoken";

export async function userMi(req,res,next) {
    try{
    let fe=req.headers.authorization
    if (!fe) {
        res.status(400).json({
            meassage:"Invalid token"})                
    }
    let arr = fe.split(" ")
    let token=arr[1]
    let decode=jwt.verify(token,process.env.THE_KEY)
    if(decode.role!="user"){
        res.status(401).json({
            message:"Unauthorized User"
        })
    }
    req.uId=decode.id
    next()
    }catch(Err)
    {
        res.status(500).json({
            meassage:Err.message})
    }
}

export async function adminMi(req,res,next) {
    try{
    let fe=req.headers.authorization
    if (!fe) {
        res.status(400).json({
            meassage:"Invalid token"})                
    }
    let arr = fe.split(" ")
    let token=arr[1]
    let decode=jwt.verify(token,process.env.THE_KEY)
    // req.uId=decode.id
    if(decode.role!="admin"){
        res.status(401).json({
            message:"Unauthorized Request"
        })
    }
    next()
    }catch(Err)
    {
        res.status(500).json({
            meassage:Err.message
        })
    }
}

export async function commonMi(req,res,next) {
    try{
    let fe=req.headers.authorization
    if (!fe) {
        res.status(400).json({
            meassage:"Invalid token"})                
    }
    let arr = fe.split(" ")
    let token=arr[1]
    let decode=jwt.verify(token,process.env.THE_KEY)
    // req.uId=decode.id
    
    if(decode.role=="admin" || decode.role=='user'){
    next()
    return;
    }
        res.status(401).json({            
            message:"Unauthorized Request"
        })
    }catch(Err)
    {
        res.status(500).json({            
            meassage:Err.message
        })
    }
}