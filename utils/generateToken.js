import jwt from "jsonwebtoken";

export function generateToken(result,s){
        let token= jwt.sign({id:result._id,role:result.role},process.env.THE_KEY,{expiresIn:`${s}d`})
        return token
}

