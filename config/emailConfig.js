import { config } from "dotenv";
import nodemailer from "nodemailer";
import dotenv from 'dotenv';
dotenv.config()

export const transporter = nodemailer.createTransport({
  service:"gmail",
//   port:587,
//   secure:false,
  auth: {   
    user: process.env.EMAIL,
    pass: process.env.EMAIL_KEY,
  }
});

// } catch (error) {
//     console.log(error.message);
// }
