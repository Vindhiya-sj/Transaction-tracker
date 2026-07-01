const express = require("express");
const router = express.Router();
const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const transporter = require("../mailer");

const SECRET = "shhhhh";


router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    bcrypt.hash(password, 10, async (err, hash) => {
      if (err) {
        return res.status(500).json({ message: "Hashing error" });
      }

      const newUser = new User({
        name,
        email,
        password: hash,   
      });

      await newUser.save();

      res.json({ message: "Register Successful" });
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (email === "admins1@example.com" && password === "mnopq") {
      const token = jwt.sign(
        {
          id: "admin_id",
          isAdmin: true,
        },
        SECRET,
        { expiresIn: "1d" }
      );

      return res.json({
        message: "AdminLogin Successful",
        token,
        user: {
          id: "admin_id",
          email: "admins1@example.com",
          isAdmin: true,
        },
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }
    const token = jwt.sign(
      {
        id: user._id,
        isAdmin: false
      },
      SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      message: "Login Successful",
      token,
      user: {
        id: user._id,
        email: user.email,
        isAdmin: false,
      },
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User Not Found" });
    }

    const token = jwt.sign({ id: user._id }, SECRET, { expiresIn: "15m" });

    await transporter.sendMail({
      from: '"Support Team" <yourmail@gmail.com>',
      to: email,
      subject: "Password Reset",
      html: `
        <h2>Password Reset</h2>
        <p>Click below to reset your password:</p>
        <a href="http://localhost:5173/reset-password/${token}">
          Reset Password
        </a>
      `,
    });

    res.json({ message: "Reset Email Sent Successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.put("/reset-password/:token", async (req, res) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ message: "Password required" });
    }

    const decoded = jwt.verify(req.params.token, SECRET);

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.findByIdAndUpdate(
      decoded.id,
      { password: hashedPassword },
      { new: true }
    );

    if (!user) {
      return res.status(400).json({ message: "Invalid token" });
    }

    res.json({ message: "Password Updated Successfully" });

  } catch (err) {
    res.status(400).json({ message: "Token expired or invalid" });
  }
});

router.get("/registration_stats", async (req, res) => {
  try {
    const result = await User.aggregate([
      {
        // 1. Group documents by formatting the 'createdAt' date to YYYY-MM-DD
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
          },
          count: { $sum: 1 } // Increment count by 1 for each document in the group
        }
      },
      {
        // 2. Sort the dates in ascending order (oldest to newest)
        $sort: { _id: 1 }
      },
      {
        // 3. Clean up the output keys (Optional)
        $project: {
          _id: 0,
          date: "$_id",
          count: 1
        }
      }
    ]);

    res.json(result);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.get("/userdata", async (req, res) => {
  try {
    const user = await User.find().select("-password");

    if (!user) {  
      return res.status(404).json({
        message: "User not found",
      });
    }
    res.status(200).json(user);
  } catch (error) {

    console.error("Error fetching user:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// Enable User
router.put("/enable/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        status: "enabled",
        disabled: false,
      },
      { new: true }
    );

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Disable User
router.put("/disable/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        status: "disabled",
        disabled: true,
      },
      { new: true }
    );

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports = router;