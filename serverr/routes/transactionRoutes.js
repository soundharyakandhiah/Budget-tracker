import express from "express";
import Transaction from "../models/Transaction.js";

const router = express.Router();

// GET all transactions
router.get("/", async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ createdAt: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST new transaction
router.post("/", async (req, res) => {
  try {
    const { text, amount } = req.body;

    if (!text || amount === undefined) {
      return res.status(400).json({ message: "Text and amount are required" });
    }

    const transaction = new Transaction({
      text,
      amount: Number(amount), // ✅ ensure it's a number
    });

    const saved = await transaction.save();
    res.status(201).json(saved); // ✅ return the saved transaction
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
