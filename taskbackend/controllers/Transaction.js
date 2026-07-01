const express = require("express");

const router = express.Router();

const Transaction = require("../models/Transaction");
const jwt = require("jsonwebtoken");


// ADD TRANSACTION
router.post("/add-transaction", async (req, res) => {

  console.log(req.headers.authorization);
  const token = req.headers.authorization.split(" ")[1];
  const decoded = jwt.verify(token, 'shhhhh');
  console.log(decoded);

  try {

    console.log(req.body);

    const { type, amount, notes } = req.body;

    const newTransaction = new Transaction({

      type,
      amount: Number(amount),
      notes,
      user: decoded.id
    });

    const saved = await newTransaction.save();

    res.json(saved);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message
    });
  }
});
// GET ALL TRANSACTIONS
router.get("/transactions", async (req, res) => {
    try {
        const token = req.headers.authorization.split(" ")[1];
        const decoded = jwt.verify(token, "shhhhh");

        const data = await Transaction.find({ user: decoded.id });

        console.log(data);

        res.json(data);   // <-- should be an array
    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: err.message
        });
    }
});


// GET SINGLE TRANSACTION
router.get("/transaction/:id", async (req, res) => {

  try {

    const transaction =
      await Transaction.findById(req.params.id);

    res.json(transaction);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message
    });
  }
});


// UPDATE TRANSACTION
router.put("/update-transaction/:id", async (req, res) => {

  try {

    const { type, amount, notes } = req.body;

    const updatedTransaction =
      await Transaction.findByIdAndUpdate(
        req.params.id,
        {
          type,
          amount,
          notes
        },
        { new: true }
      );

    res.json(updatedTransaction);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message
    });
  }
});


// DELETE TRANSACTION
router.delete("/delete-transaction/:id", async (req, res) => {
  const token = req.headers.authorization.split(" ")[1];
  const decoded = jwt.verify(token, 'shhhhh');

  try {

    await Transaction.findOneAndDelete(
      { _id: req.params.id, user: decoded.id }
    );
    
    res.json({
      message: "Deleted Successfully"
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message
    });
  }
});
// GET ALL TRANSACTIONS (ADMIN)
router.get("/admin/transactions", async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate("user", "name email");

    res.json(transactions);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
});


module.exports = router;