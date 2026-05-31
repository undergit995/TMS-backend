import express from "express";
import {
  delUser,
  getUser,
  putUser,
  resetPass,
  userAuth,
  userPost,
  otpVerify,
  linkGen,
  otpGen,
  refreshTk,
} from "../Controller/useController.js";
import { adminMi, userMi } from "../Middleware/userMid.js";
import { transporter } from "../config/emailConfig.js";
import { userModel } from "../Model/userModel.js";
import jwt from "jsonwebtoken";
import details from "../config/multer.js";
const route = express.Router();

route.post("/userOne", userPost);
route.post("/linkgen", linkGen);
route.post("/tokenRefresh", refreshTk);
route.post("/otpGen", otpGen);
route.post("/resetVerify", resetPass);
route.post("/verifyBy", otpVerify);
route.post("/auth", userAuth);
route.get("/userGet/:id", getUser);
route.put("/userPut/:id", putUser);
route.delete("/userDel/:id", delUser);

export default route;
