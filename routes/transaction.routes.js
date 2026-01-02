const express = require("express");
const router = express.Router();

const {
    createTransaction,
    getTransactions,
} = require("../controllers/transaction.controller");

const { protect } = require("../middleware/auth.middleware");

// Create transaction
router.post("/", protect, createTransaction);

// Get all transactions for logged-in user
router.get("/", protect, getTransactions);

module.exports = router;
