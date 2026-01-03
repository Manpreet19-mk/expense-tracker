const express = require("express");
const router = express.Router();

const {
    createTransaction,
    getTransactions,
    deleteTransaction,
    updateTransaction
} = require("../controllers/transaction.controller");

const { protect } = require("../middleware/auth.middleware");

// Create transaction
router.post("/", protect, createTransaction);

// Get all transactions for logged-in user
router.get("/", protect, getTransactions);
router.delete("/:id", protect, deleteTransaction);
router.put("/:id", protect, updateTransaction);

module.exports = router;
