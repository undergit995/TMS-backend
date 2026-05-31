import { userModel } from "../Model/userModel.js";
import jwt from "jsonwebtoken";
import { transporter } from "../config/emailConfig.js";
import { generateToken } from "../utils/generateToken.js";

export const userPost = async (req, res) => {
  try {
    let body = req.body
    
    if (!body) {
        res.status(400).json({
            message: "Error",
      });
      return;
    }
    let bodyFind = await userModel.findOne({ email: body.email });
    if (bodyFind) {
      res.status(409).json({
        message: "Email already exists",
      });
      return;
    }
    // if(bodyFind==[]){
    let dbuser = await userModel.create(body);
    dbuser.photo = `uploads/&{req.file.filename}`;
    dbuser.save();
    let store = await userModel.find({ email: body.email });
    res.status(201).json({
      message: "Registration Successfull",
      data: store,
    });
  } catch (Err) {
    res.status(500).json({
      message: Err.message,
    });
  }
};

export const linkGen = async (req, res) => {
  try {
    let body = req.body;
    let userDb = await userModel.findOne(body);
    if (!body) {
      res.status(400).json({
        message: error.message,
      });
      return;
    }
    let token = jwt.sign({ id: userDb._id }, "qwerty!@#$%09", {
      expiresIn: "10m",
    });
    console.log(token);
    let link = `http://localhost:5173/resetlink/${token}`;
    await transporter.sendMail({
      from: "c2.09.17bec0122@gmail.com",
      to: userDb.email,
      subject: "TMS Reset Password",
      html: `
      <h1>Reset Link</h1>
      <hr/>
      <div>
      <h1 style="font-size:50px;text-align:center">${link}</h1>
      <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Porro, deserunt? Blanditiis id quia ratione. Excepturi cupiditate dicta saepe ex voluptate officiis minima obcaecati ipsa qui,
           voluptatum, doloremque necessitatibus harum accusamus!
                <p/>
      <div/>
      `,
    });
    res.status(200).json({
      message: "Sent",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const otpGen = async (req, res) => {
  try {
    let otp = Math.trunc(Math.random() * 10000);
    let user = await userModel.findOne({ email: req.body.email });
    user.otp = otp;
    user.save();

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: user.email,
      subject: "TMS OTP",
      html: `
      <h1>OTP for Email Verification</h1>
      <hr/>
      <div>
      <h1 style="font-size:50px;text-align:center">${otp}</h1>
      <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro, deserunt? Blanditiis id quia ratione. Excepturi cupiditate dicta saepe ex voluptate officiis minima obcaecati ipsa qui, voluptatum, doloremque necessitatibus harum accusamus!
                <p/>
      <div/>
      `,
    });
    res.json({
      message: "OTP Sent",
    });
  } catch (error) {
    res.json({
      message: error.message,
    });
  }
};

export const putUser = async (req, res) => {
  try {
    let id = req.params.id;
    let body = req.body;
    console.log(body.id);
    let bodyFind = await userModel.findByIdAndUpdate(id, body);

    let up = await userModel.findById(id);
    res.status(201).json({
      message: "Updated Successfully",
      data: up,
    });
  } catch (Err) {
    res.status(500).json({
      message: Err.message,
    });
  }
};

export const resetPass = async (req, res) => {
  try {
    let body = req.body;
    if (!body.password) {
      res.status(400).json({
        message: "Invalid request",
      });
      return;
    }
    let head = req.headers.authorization;
    let header = head.split(" ")[1];
    let decode = jwt.verify(header, "qwerty!@#$%09");
    console.log(decode);
    if (!decode) {
      res.status(400).json({
        message: "Invalid token",
      });
      return;
    }
    await userModel.findByIdAndUpdate(decode.id, { password: body.password });
    // let up=await userModel.findById(body.id)
    res.status(201).json({
      message: "Updated Successfully",
    });
  } catch (Err) {
    res.status(500).json({
      message: "Invalid ",
    });
  }
};

export const otpVerify = async (req, res) => {
  try {
    let body = req.body;
    if (!body.otp) {
      res.status(400).json({
        message: "Invalid OTP",
      });
      return;
    }
    console.log(body);
    
    let user = await userModel.findOne({ email: body.email });
    console.log(user);
    if (body.otp != user.otp) {
      res.status(400).json({
        message: "Invalid OTP",
      });
      return;
    }

    await userModel.updateOne({ email: body.email }, { isVerified: true, otp: null });
    res.status(201).json({
      message: "Verified Successfully",
    });
  } catch (Err) {
    res.status(500).json({
      message: "Invalid Otp",
    });
  }
};

// export const refreshTk =async(req,res)=>{
//     try{
//         let token=req.cookie('refreshToken')
//         if(token.em){
//         }

//     // if(body.otp!=verifyIt.otp){
//     // res.status(400).json({
//     //     message:"Invalid OTP"
//     // })
//     // }
//     // await userModel.updateOne({email:body.email},{isVerified:true})
//     // let up=await userModel.findById(body.id)
//     res.status(201).json({
//         message:"Verified Successfully"
//     })
//     }
//     catch(Err){
//     res.status(500).json({
//         message:"Invalid "
//     })
//     }
// }

export const delUser = async (req, res) => {
  try {
    let id = req.params.id;
    let body = req.body;
    let bodyFind = await userModel.findByIdAndDelete(id);
    let up = await userModel.findById(id);
    res.status(204).json({
      message: "Deleted!",
    });
  } catch (Err) {
    res.status(500).json({
      message: Err.message,
    });
  }
};

export const userAuth = async (req, res) => {
  try {
    let body = req.body;
    let result = await userModel.findOne(body);
    if (!result) {
      return res.status(400).json({
        message: "Invalid Credentails or User doesn't exist",
      });
    }
    if (!result.isVerified) {
      console.log("if this");

      res.status(401).json({
        message: "Only verified user can login",
        isVerified: false,
      });
      return;
    }
    let accessToken = generateToken(result, 1);
    let refreshToken = generateToken(result, 10);
    result.refreshToken = refreshToken;
    result.save();

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
    });

    res.status(200).json({
      token: accessToken,
      role: result.role,
      name: result.name,
      photo:result.photo
    });
  } catch (Err) {
    res.status(500).json({
      message: Err.message,
    });
  }
};

export const refreshTk = async (req, res) => {
  try {
    let body = req.cookies.refreshToken;
    console.log("result", body);
    let result = await userModel.findOne({ refreshToken: body });
    if (!result) {
      return res.status(403).json({
        message: "Invalid Credentails or User doesn't exist",
      });
    }
    if (!result.refreshToken) {
      res.status(401).json({
        message: "Login again",
      });
      return;
    }
    let token = generateToken(result, 1);
    res.status(200).json({
      token: token,
      role: result.role,
      name: result.name,
    });
  } catch (Err) {
    res.status(500).json({
      message: Err.message,
    });
  }
};

export const getUser = async (req, res) => {
  try {
    let email = req.params.id;
    let userOne = await userModel.findById(email );
    res.status(200).json({
      message: "Login retrieved",
      data: userOne,
    });
  } catch (Err) {
    res.status(500).json({
      message: Err.message,
    });
  }
};
