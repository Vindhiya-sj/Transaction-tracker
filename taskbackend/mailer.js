

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({

    service: "gmail",

    auth: {

        user: "vvindhiya590@gmail.com",

        pass: "rqnn zrrl pjrq vkaa"
    }
});
module.exports = transporter;