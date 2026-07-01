import nodemailer from "nodemailer";
const router = require("express").Router();


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "vvindhiya590@gmail.com",
    pass: "rqnn zrrl pjrq vkaa", // The 16-character App Password
  },
});

export default transporter;