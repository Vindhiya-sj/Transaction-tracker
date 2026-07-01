
const SECRET = "shhhhh";
const express = require("express");
const router = express.Router();
const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const transporter = require("../mailer");


router.post("/adminlogin", async (req, res) => {
    try {   
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }
        if(!user.isAdmin){
            return res.status(403).json({ message: "Access denied" });
        }
        const token = jwt.sign({ id: user._id,isAdmin: user.isAdmin}, SECRET, { expiresIn: "1d" });
        res.json({ message: " AdminLogin Successful", token, user: { id: user._id, isAdmin: user.isAdmin } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;

